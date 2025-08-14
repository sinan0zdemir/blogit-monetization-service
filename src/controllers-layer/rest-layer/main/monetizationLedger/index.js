const express = require("express");

// MonetizationLedger Db Object Rest Api Router
const monetizationLedgerRouter = express.Router();

// add MonetizationLedger controllers

// getMonetizationLedger controller
monetizationLedgerRouter.get(
  "/monetizationledgers/:monetizationLedgerId",
  require("./get-monetizationledger"),
);
// createMonetizationLedger controller
monetizationLedgerRouter.post(
  "/monetizationledgers",
  require("./create-monetizationledger"),
);
// updateMonetizationLedger controller
monetizationLedgerRouter.patch(
  "/monetizationledgers/:monetizationLedgerId",
  require("./update-monetizationledger"),
);
// deleteMonetizationLedger controller
monetizationLedgerRouter.delete(
  "/monetizationledgers/:monetizationLedgerId",
  require("./delete-monetizationledger"),
);
// listMonetizationLedger controller
monetizationLedgerRouter.get(
  "/monetizationledger",
  require("./list-monetizationledger"),
);

module.exports = monetizationLedgerRouter;
