import assert from "node:assert/strict";
import { test } from "node:test";

process.env.NODE_ENV = "test";
process.env.USE_DEMO_DATA = "true";
process.env.MAIL_DRY_RUN = "true";

const { sendFlatBill, sendBulkBills, getBillStatus } =
  await import("../src/controllers/billingNotificationController.js");
const response = () => ({
  statusCode: 200,
  status(code) { this.statusCode = code; return this; },
  json(body) { this.body = body; return this; },
});

test("individual demo bills for different residents go only to Hari", async () => {
  for (const flatId of ["A-101", "B-101"]) {
    const res = response();
    await sendFlatBill({ params: { flatId }, body: { cycleId: "2025-04-01" } }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.email, "hari@terraclime.com");
    assert.match(res.body.messageId, /^dry-run-/);
  }
});

test("bulk demo send uses the selected flats", async () => {
  const res = response();
  await sendBulkBills({ body: { cycleId: "2025-04-01", flatIds: ["A-101"] } }, res);
  assert.equal(res.statusCode, 202);
  assert.equal(res.body.total, 1);

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const status = response();
    getBillStatus({ params: { jobId: res.body.jobId } }, status);
    if (status.body.status === "done") {
      assert.equal(status.body.sent, 1);
      assert.equal(status.body.failed, 0);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.fail("bulk send did not complete");
});
