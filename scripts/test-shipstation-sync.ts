/**
 * Stubbed tests for the ShipStation sync logic — no real network call and no real database.
 * The project has no test framework installed, so this follows the same plain-tsx-script
 * convention as scripts/seed.ts rather than adding a new dependency for one feature's tests.
 *
 * pushOrderToShipstation / cancelShipstationOrder take their ShipStation-client and email
 * dependencies as an optional parameter specifically so tests can substitute stubs here without
 * needing a module-mocking framework.
 *
 * Run: npx tsx scripts/test-shipstation-sync.ts
 */
import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env" });
loadEnv({ path: ".env.local", override: true });

import assert from "assert";

type Call = { args: any[] };
const calls: Record<string, Call[]> = {};
function record(name: string, args: any[]) {
  (calls[name] ??= []).push({ args });
}
function resetCalls() {
  for (const k of Object.keys(calls)) delete calls[k];
}

function makeStubDeps() {
  return {
    createOrder: async (input: any) => {
      record("createOrder", [input]);
      if (input.orderKey === "hrl-999-force-fail") throw new Error("stubbed ShipStation failure");
      return { orderId: 555, orderKey: input.orderKey };
    },
    sendTrackedEmail: async (args: any) => {
      record("sendTrackedEmail", [args]);
      return { success: true };
    },
  };
}

function makeFakePayload() {
  const updates: any[] = [];
  return {
    updates,
    update: async ({ id, data }: any) => {
      updates.push({ id, data });
      return { id, ...data };
    },
  } as any;
}

function baseOrder(overrides: Record<string, any> = {}) {
  return {
    id: 999,
    orderNumber: "1999",
    total: 59.99,
    createdAt: new Date().toISOString(),
    customerFirstName: "Jane",
    customerLastName: "Doe",
    customerPhone: "555-0100",
    guestEmail: "jane@example.com",
    shippingAddress: { line1: "123 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "US" },
    billingAddress: { line1: "123 Main St", city: "Austin", state: "TX", postalCode: "78701", country: "US" },
    items: [{ variant: "SKU-1", variantTitle: "10mg", price: 59.99, quantity: 1, productSnapshot: { name: "Test Peptide" } }],
    shipstationSyncStatus: "pending",
    shipstationSyncAttempts: 0,
    shipstationOrderId: null,
    shipstationRetry: false,
    carrier: null,
    trackingNumber: null,
    ...overrides,
  };
}

async function run() {
  const { pushOrderToShipstation, cancelShipstationOrder } = await import("../lib/shipstation/sync");
  const { isOwnOrderKey, orderIdFromOrderKey, buildShipstationOrderKey } = await import("../lib/shipstation/config");
  const { buildTrackingUrl } = await import("../lib/shipstation/trackingUrl");

  process.env.SHIPSTATION_STORE_ID = "123";

  // 1. Happy path: valid domestic address pushes successfully.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await pushOrderToShipstation(payload, baseOrder(), deps);
    assert.strictEqual(calls.createOrder?.length, 1, "expected one createOrder call");
    assert.strictEqual(calls.createOrder![0].args[0].orderKey, "hrl-999");
    const update = payload.updates[0];
    assert.strictEqual(update.data.shipstationSyncStatus, "synced");
    assert.strictEqual(update.data.shipstationOrderId, "555");
    console.log("PASS: happy path pushes and marks synced");
  }

  // 2. International address: never pushed, marked manual, staff emailed.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await pushOrderToShipstation(
      payload,
      baseOrder({ shippingAddress: { line1: "1 Rue de Paris", city: "Paris", state: "", postalCode: "75001", country: "FR" } }),
      deps
    );
    assert.strictEqual(calls.createOrder?.length ?? 0, 0, "international order must never be pushed to ShipStation");
    assert.strictEqual(payload.updates[0].data.shipstationSyncStatus, "manual");
    assert.ok(calls.sendTrackedEmail?.length, "staff should be emailed about the manual order");
    console.log("PASS: international address is skipped and flagged manual");
  }

  // 3. Incomplete address: never pushed, marked manual.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await pushOrderToShipstation(
      payload,
      baseOrder({ shippingAddress: { line1: "", city: "", state: "", postalCode: "", country: "" } }),
      deps
    );
    assert.strictEqual(calls.createOrder?.length ?? 0, 0, "incomplete address must never be pushed");
    assert.strictEqual(payload.updates[0].data.shipstationSyncStatus, "manual");
    console.log("PASS: incomplete address is skipped and flagged manual");
  }

  // 4. Idempotency: an already-synced order is not re-pushed.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await pushOrderToShipstation(payload, baseOrder({ shipstationSyncStatus: "synced", shipstationOrderId: "555" }), deps);
    assert.strictEqual(calls.createOrder?.length ?? 0, 0, "already-synced order must not be re-pushed");
    assert.strictEqual(payload.updates.length, 0, "no update should happen either");
    console.log("PASS: already-synced order is not re-pushed");
  }

  // 5. shipstationRetry forces a re-push even when already synced/manual.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await pushOrderToShipstation(payload, baseOrder({ shipstationSyncStatus: "manual", shipstationRetry: true }), deps);
    assert.strictEqual(calls.createOrder?.length, 1, "retry flag must force a re-push");
    assert.strictEqual(payload.updates[0].data.shipstationRetry, false, "retry flag must be reset after a successful push");
    console.log("PASS: shipstationRetry forces a re-push and resets itself");
  }

  // 6. A ShipStation failure is recorded, not thrown.
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    // The stub throws specifically for this id, so the resulting orderKey is "hrl-999-force-fail".
    const failing = baseOrder({ id: "999-force-fail" });
    await assert.doesNotReject(
      () => pushOrderToShipstation(payload, failing, deps),
      "a ShipStation error must never throw out of pushOrderToShipstation"
    );
    assert.strictEqual(payload.updates[0].data.shipstationSyncStatus, "failed");
    assert.ok(payload.updates[0].data.shipstationSyncError, "the failure reason must be recorded");
    console.log("PASS: ShipStation failures are caught and recorded, never thrown");
  }

  // 7. Cancellation after shipping emails staff (ShipStation can't un-ship).
  {
    resetCalls();
    const payload = makeFakePayload();
    const deps = makeStubDeps();
    await cancelShipstationOrder(
      payload,
      baseOrder({
        shipstationSyncStatus: "synced",
        shipstationOrderId: "555",
        carrier: "usps",
        trackingNumber: "9400111899223197428490",
      }),
      deps
    );
    assert.ok(calls.sendTrackedEmail?.some((c) => /already shipped/.test(c.args[0].subject)), "staff must be emailed when a shipped order is cancelled");
    assert.strictEqual(
      calls.createOrder?.some((c) => c.args[0].orderStatus === "cancelled"),
      true,
      "cancellation must POST orderStatus=cancelled, never DELETE"
    );
    console.log("PASS: cancelling an already-shipped order alerts staff and transitions (not deletes) the ShipStation order");
  }

  // 8. Order key helpers: ownership check and id extraction, including the post-cancel resend form.
  {
    assert.strictEqual(isOwnOrderKey("hrl-42"), true);
    assert.strictEqual(isOwnOrderKey("99pp-42"), false, "must never treat another site's order key as its own");
    assert.strictEqual(isOwnOrderKey("hbc-1"), false);
    assert.strictEqual(orderIdFromOrderKey("hrl-42"), 42);
    assert.strictEqual(orderIdFromOrderKey("hrl-42-r555"), 42);
    assert.strictEqual(orderIdFromOrderKey("99pp-42"), null);
    assert.strictEqual(buildShipstationOrderKey(42), "hrl-42");
    assert.strictEqual(buildShipstationOrderKey(42, 555), "hrl-42-r555");
    console.log("PASS: order key helpers correctly scope to this site only");
  }

  // 9. Tracking URL builder: known carriers resolve, unknown carriers return null (no broken link).
  {
    assert.ok(buildTrackingUrl("usps", "9400111899223197428490")?.includes("usps.com"));
    assert.ok(buildTrackingUrl("ups", "1Z999AA10123456784")?.includes("ups.com"));
    assert.ok(buildTrackingUrl("fedex", "123456789012")?.includes("fedex.com"));
    assert.strictEqual(buildTrackingUrl("some_unknown_carrier", "123"), null);
    assert.strictEqual(buildTrackingUrl(null, "123"), null);
    console.log("PASS: tracking URL builder resolves known carriers and returns null for unknown ones");
  }

  console.log("\nAll ShipStation stub tests passed.");
}

run().catch((err) => {
  console.error("TEST FAILURE:", err);
  process.exitCode = 1;
});
