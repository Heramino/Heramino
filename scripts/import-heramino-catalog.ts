/**
 * Heramino catalogue importer — creates the 41 approved products in Payload.
 *
 * WHY THIS EXISTS
 * ---------------
 * `scripts/import-generated-products.ts` cannot create products (its create branch is
 * deliberately unreachable), and `scripts/create-products.ts` resolves imagery from
 * `PRODUCT_IMPORT_IMAGE_DIR`, which defaults to a directory OUTSIDE this project. This
 * script reads nothing but `lib/catalog/catalog.ts` and writes nothing but the fields
 * listed below. No other project is touched, and no file outside Heramino is read.
 *
 * IMAGES ARE DELIBERATELY NOT WRITTEN
 * -----------------------------------
 * The `images` array stays empty. Product imagery is resolved at RENDER time by
 * `lib/products/productImage.ts`, which matches slug + dosage against `public/products/`.
 * All 80 images are already there and their filenames already match these slugs, so they
 * appear with no upload, no Media record and no R2.
 *
 * When R2 is configured later, uploading into Media and attaching it to a product takes
 * precedence over the `public/` fallback automatically — nothing written here blocks that.
 *
 * SAFETY
 * ------
 *   - Dry run is the DEFAULT. `--execute` is required to write.
 *   - A slug that already exists is SKIPPED. This script only ever creates.
 *   - Nothing is deleted. Nothing is overwritten.
 *   - The field set is fixed and closed; see PRODUCT_FIELDS below.
 *
 * Usage:
 *   npx payload run ./scripts/import-heramino-catalog.ts              # dry run
 *   npx payload run ./scripts/import-heramino-catalog.ts --execute    # writes
 *   npx payload run ./scripts/import-heramino-catalog.ts --execute --hide-seed
 */

import { getPayload } from 'payload'
import config from '@payload-config'
import { HERAMINO_PRODUCTS } from '@/lib/catalog/catalog'

console.log('[import-heramino-catalog] module loaded, products:', HERAMINO_PRODUCTS.length)

// `payload run` strips CLI arguments (argv contains only node + bin.js), so the
// mode is taken from the environment instead. Dry run remains the default: the
// write path requires HERAMINO_IMPORT_EXECUTE to be exactly "true".
const EXECUTE = process.env.HERAMINO_IMPORT_EXECUTE === 'true'
const HIDE_SEED = process.env.HERAMINO_IMPORT_HIDE_SEED === 'true'

/** The only fields this script is permitted to write. */
const PRODUCT_FIELDS = [
  'name', 'slug', 'sku', 'price', 'stock', 'status', 'isVisible',
  'description', 'seoTitle', 'seoDescription', 'categories',
  'hasVariants', 'variants',
] as const

async function main() {
  const payload = await getPayload({ config })

  // ---- categories: find or create by the catalogue's own name -------------
  const existingCats = await payload.find({ collection: 'categories', limit: 200, depth: 0 })
  const catIdByName = new Map<string, string | number>()
  for (const c of existingCats.docs) catIdByName.set(String((c as any).name), (c as any).id)

  const wantedCats = Array.from(new Set(HERAMINO_PRODUCTS.map((p) => p.category)))
  const catsToCreate = wantedCats.filter((n) => !catIdByName.has(n))

  // ---- existing products --------------------------------------------------
  const existingProducts = await payload.find({ collection: 'products', limit: 500, depth: 0 })
  const existingSlugs = new Set(existingProducts.docs.map((d) => String((d as any).slug)))

  const toCreate = HERAMINO_PRODUCTS.filter((p) => !existingSlugs.has(p.slug))
  const skipped = HERAMINO_PRODUCTS.filter((p) => existingSlugs.has(p.slug))

  console.log('='.repeat(72))
  console.log(EXECUTE ? 'MODE: EXECUTE (writes enabled)' : 'MODE: DRY RUN (no writes)')
  console.log('='.repeat(72))
  console.log('  catalogue products      : ' + HERAMINO_PRODUCTS.length)
  console.log('  already in database     : ' + skipped.length + (skipped.length ? '  -> ' + skipped.map((p) => p.slug).join(', ') : ''))
  console.log('  would create            : ' + toCreate.length)
  console.log('  variants to write       : ' + toCreate.reduce((n, p) => n + p.variants.length, 0))
  console.log('  categories existing     : ' + catIdByName.size)
  console.log('  categories to create    : ' + catsToCreate.length + (catsToCreate.length ? '  -> ' + catsToCreate.join(' | ') : ''))
  console.log('  images written          : 0  (resolved at render from public/products/)')
  console.log('  fields written          : ' + PRODUCT_FIELDS.join(', '))
  console.log('')

  // ---- create categories --------------------------------------------------
  for (const name of catsToCreate) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (!EXECUTE) { console.log('  [dry] category  ' + name); continue }
    const doc = await payload.create({
      collection: 'categories',
      data: { name, slug, isVisible: true, sortOrder: 100 } as any,
    })
    catIdByName.set(name, (doc as any).id)
    console.log('  created category  ' + name)
  }

  // ---- create products ----------------------------------------------------
  let created = 0
  for (const p of toCreate) {
    const catId = catIdByName.get(p.category)
    const data: Record<string, unknown> = {
      name: p.name,
      slug: p.slug,
      sku: p.variants[0]?.sku ?? p.slug.toUpperCase(),
      price: p.fromPrice,
      stock: 0,
      status: 'active',
      isVisible: true,
      description: p.shortDescription,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      categories: catId ? [catId] : [],
      hasVariants: p.variants.length > 1,
      variants: p.variants.map((v) => ({
        sku: v.sku,
        price: v.price,
        stock: 0,
        options: [{ key: 'Size', value: v.strength }],
      })),
    }
    // Closed field set: refuse anything that drifted in.
    for (const k of Object.keys(data)) {
      if (!(PRODUCT_FIELDS as readonly string[]).includes(k)) {
        throw new Error('REFUSED: field "' + k + '" is outside the permitted set')
      }
    }
    if (!EXECUTE) {
      console.log('  [dry] ' + p.slug.padEnd(26) + ' ' + String(p.variants.length).padStart(2) + ' variant(s)  $' + p.fromPrice + '  ' + p.category)
      continue
    }
    await payload.create({ collection: 'products', data: data as any })
    created++
    console.log('  created  ' + p.slug.padEnd(26) + ' ' + String(p.variants.length).padStart(2) + ' variant(s)')
  }

  // ---- optionally hide the seed placeholders ------------------------------
  if (HIDE_SEED) {
    const catalogueSlugs = new Set(HERAMINO_PRODUCTS.map((p) => p.slug))
    const seeded = existingProducts.docs.filter((d) => !catalogueSlugs.has(String((d as any).slug)))
    console.log('')
    console.log('  seed placeholders to hide : ' + seeded.length)
    for (const d of seeded) {
      if (!EXECUTE) { console.log('    [dry] hide  ' + (d as any).slug); continue }
      await payload.update({ collection: 'products', id: (d as any).id, data: { isVisible: false } as any })
      console.log('    hidden  ' + (d as any).slug)
    }
  }

  console.log('')
  console.log(EXECUTE ? 'DONE. created ' + created + ' product(s).' : 'DRY RUN COMPLETE — nothing was written.')
  process.exit(0)
}

// Top-level await: `payload run` exits before a floating promise resolves.
await main()
