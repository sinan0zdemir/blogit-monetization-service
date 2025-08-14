const express = require("express");

// Payout Db Object Rest Api Router
const payoutRouter = express.Router();

// add Payout controllers

// getPayout controller
payoutRouter.get("/payouts/:payoutId", require("./get-payout"));
// createPayout controller
payoutRouter.post("/payouts", require("./create-payout"));
// updatePayout controller
payoutRouter.patch("/payouts/:payoutId", require("./update-payout"));
// deletePayout controller
payoutRouter.delete("/payouts/:payoutId", require("./delete-payout"));
// listPayouts controller
payoutRouter.get("/payouts", require("./list-payouts"));

module.exports = payoutRouter;
