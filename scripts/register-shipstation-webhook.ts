import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env" });
loadEnv({ path: ".env.local", override: true });

/**
 * Registers (or verifies) this site's SHIP_NOTIFY webhook with ShipStation.
 *
 * Dry run by default — prints what it would do. Pass --apply to actually subscribe.
 *
 *   npx tsx scripts/register-shipstation-webhook.ts --base-url https://www.heraminolab.com [--store-id 123] [--apply]
 *
 * Only ever touches a webhook whose target_url host matches --base-url's own host, and never
 * deletes or modifies a webhook pointing anywhere else — this ShipStation account is shared with
 * other sites, and their webhooks are not this script's business.
 */
async function main() {
  const { listWebhooks, subscribeWebhook } = await import("../lib/shipstation/client");
  const { computeShipstationWebhookToken } = await import("../lib/shipstation/webhookToken");

  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const baseUrlArg = args[args.indexOf("--base-url") + 1];
  const storeIdArg = args.includes("--store-id") ? args[args.indexOf("--store-id") + 1] : undefined;

  if (!baseUrlArg) {
    console.error("Usage: tsx scripts/register-shipstation-webhook.ts --base-url <https://your-domain> [--store-id <id>] [--apply]");
    process.exit(1);
  }

  const baseUrl = baseUrlArg.replace(/\/+$/, "");
  const baseHost = new URL(baseUrl).hostname;
  const storeId = storeIdArg ? Number(storeIdArg) : process.env.SHIPSTATION_STORE_ID ? Number(process.env.SHIPSTATION_STORE_ID) : undefined;

  const token = computeShipstationWebhookToken();
  const targetUrl = `${baseUrl}/api/webhooks/shipstation?token=${token}`;

  console.log(`Target URL: ${targetUrl}`);
  console.log(`Store ID: ${storeId ?? "(not set)"}`);

  const existing = await listWebhooks();
  const ownHostWebhooks = existing.filter((w) => {
    try {
      return new URL(w.Url).hostname === baseHost;
    } catch {
      return false;
    }
  });
  const otherHostCount = existing.length - ownHostWebhooks.length;
  console.log(`Existing webhooks on this account: ${existing.length} (${otherHostCount} belong to other sites — not touched)`);

  const alreadyRegistered = ownHostWebhooks.find((w) => w.HookType === "SHIP_NOTIFY" && w.Url === targetUrl);
  if (alreadyRegistered) {
    console.log(`Already registered (WebHookID ${alreadyRegistered.WebHookID}). Nothing to do.`);
    return;
  }

  const staleOwnHostShipNotify = ownHostWebhooks.filter((w) => w.HookType === "SHIP_NOTIFY" && w.Url !== targetUrl);
  if (staleOwnHostShipNotify.length > 0) {
    console.log(
      `Found ${staleOwnHostShipNotify.length} existing SHIP_NOTIFY webhook(s) on this domain with a different/old URL ` +
        `(e.g. an old token). This script does not delete them automatically — remove them in the ShipStation ` +
        `dashboard if they're no longer wanted:`
    );
    for (const w of staleOwnHostShipNotify) console.log(`  WebHookID ${w.WebHookID}: ${w.Url}`);
  }

  if (!apply) {
    console.log("Dry run only — no changes made. Re-run with --apply to subscribe.");
    return;
  }

  const result = await subscribeWebhook({
    targetUrl,
    event: "SHIP_NOTIFY",
    storeId,
    // Matches the naming convention of the other sites already on this account.
    friendlyName: "Heramino Lab site (shipment tracking)",
  });
  console.log(`Subscribed. WebHookID: ${result.id}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
