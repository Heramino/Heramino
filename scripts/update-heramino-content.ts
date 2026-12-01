/**
 * Heramino content updater — writes the generated long-form content onto the 41 products.
 *
 * WHY THIS IS SEPARATE
 * --------------------
 * `scripts/import-heramino-catalog.ts` creates products with a deliberately closed field
 * set: name, slug, sku, price, stock, status, isVisible, description, seoTitle,
 * seoDescription, categories, hasVariants, variants. It does NOT write the four long body
 * sections or the FAQs. This script fills exactly those, and nothing else.
 *
 * SOURCE
 * ------
 * `lib/catalog/content.ts` only — the generated, audited content. 41 products, 10 fields
 * each, 410 FAQs. No other project is read; no file outside Heramino is touched.
 *
 * SAFETY
 * ------
 *   - Dry run is the DEFAULT. HERAMINO_CONTENT_EXECUTE=true is required to write.
 *   - UPDATE only. A slug with no matching product row is reported and skipped.
 *   - The field set is fixed and closed (CONTENT_FIELDS); anything else is refused.
 *   - Prices, SKUs, variants, categories, status and visibility are never touched.
 *   - Re-runnable: writing the same content twice is a no-op in effect.
 *
 * Usage:
 *   npx payload run ./scripts/update-heramino-content.ts                      # dry run
 *   HERAMINO_CONTENT_EXECUTE=true npx payload run ./scripts/update-heramino-content.ts
 */

import { getPayload } from 'payload'
import config from '@payload-config'
import { HERAMINO_CONTENT } from '@/lib/catalog/content'

const EXECUTE = process.env.HERAMINO_CONTENT_EXECUTE === 'true'

/** The only fields this script is permitted to write. */
const CONTENT_FIELDS = [
  'productDetailsTitle', 'productDetailsDescription',
  'researchFocusTitle', 'researchFocusDescription',
  'qualityPurityTitle', 'qualityPurityDescription',
  'complianceNoticeTitle', 'complianceNoticeDescription',
  'faqs',
] as const

const payload = await getPayload({ config })

const existing = await payload.find({ collection: 'products', limit: 500, depth: 0 })
const idBySlug = new Map<string, string | number>()
for (const d of existing.docs) idBySlug.set(String((d as any).slug), (d as any).id)

const slugs = Object.keys(HERAMINO_CONTENT)
const found = slugs.filter((s) => idBySlug.has(s))
const absent = slugs.filter((s) => !idBySlug.has(s))

console.log('='.repeat(72))
console.log(EXECUTE ? 'MODE: EXECUTE (writes enabled)' : 'MODE: DRY RUN (no writes)')
console.log('='.repeat(72))
console.log('  content entries        : ' + slugs.length)
console.log('  matched to a product   : ' + found.length)
console.log('  no product row         : ' + absent.length + (absent.length ? '  -> ' + absent.join(', ') : ''))
console.log('  fields written         : ' + CONTENT_FIELDS.join(', '))
console.log('  NOT touched            : price, sku, variants, categories, status, isVisible, images')
console.log('')

let updated = 0
let words = 0
let faqs = 0

for (const slug of found) {
  const c = (HERAMINO_CONTENT as any)[slug]
  const data: Record<string, unknown> = {
    productDetailsTitle: c.productDetailsTitle,
    productDetailsDescription: c.productDetailsDescription,
    researchFocusTitle: c.researchFocusTitle,
    researchFocusDescription: c.researchFocusDescription,
    qualityPurityTitle: c.qualityPurityTitle,
    qualityPurityDescription: c.qualityPurityDescription,
    complianceNoticeTitle: c.complianceNoticeTitle,
    complianceNoticeDescription: c.complianceNoticeDescription,
    faqs: (c.faqs ?? []).map((f: any) => ({ question: f.question, answer: f.answer })),
  }

  for (const k of Object.keys(data)) {
    if (!(CONTENT_FIELDS as readonly string[]).includes(k)) {
      throw new Error('REFUSED: field "' + k + '" is outside the permitted set')
    }
  }

  const w = [
    c.productDetailsDescription, c.researchFocusDescription,
    c.qualityPurityDescription, c.complianceNoticeDescription,
  ].join(' ').split(/\s+/).filter(Boolean).length
  words += w
  faqs += (c.faqs ?? []).length

  if (!EXECUTE) {
    console.log('  [dry] ' + slug.padEnd(30) + String(w).padStart(5) + ' words  ' + String((c.faqs ?? []).length).padStart(2) + ' FAQs')
    continue
  }
  await payload.update({ collection: 'products', id: idBySlug.get(slug)!, data: data as any })
  updated++
  console.log('  updated ' + slug.padEnd(30) + String(w).padStart(5) + ' words  ' + String((c.faqs ?? []).length).padStart(2) + ' FAQs')
}

console.log('')
console.log('  total body words : ' + words)
console.log('  total FAQs       : ' + faqs)
console.log(EXECUTE ? 'DONE. updated ' + updated + ' product(s).' : 'DRY RUN COMPLETE — nothing was written.')
process.exit(0)
