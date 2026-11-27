process.env.USE_DEMO_DATA = "true";
await import("../../microservice-runtime/src/config/env.js");

const recipient = "hari@terraclime.com";
const [{ getFlatById, getCurrentBillingCycle, getReadingsForFlat }, { buildBillData }, { sendBillMail }] =
  await Promise.all([
    import("../../microservice-runtime/src/services/dynamo.service.js"),
    import("../../microservice-runtime/src/controllers/billingNotificationController.js"),
    import("../../microservice-runtime/src/services/mailService.js"),
  ]);

const flatId = "A-101";
const cycle = await getCurrentBillingCycle();
const [flat, readings] = await Promise.all([
  getFlatById(flatId),
  getReadingsForFlat(flatId, cycle.cycleId),
]);
const billData = buildBillData({
  flat,
  readings,
  cycle,
  billId: `${cycle.cycleId}-${flatId}`,
});

const info = await sendBillMail(recipient, billData);
console.log(`Demo bill for ${flatId} ${process.env.MAIL_DRY_RUN === "true" ? "prepared for" : "sent to"} ${recipient} (${info.messageId})`);
