module.exports = (headers) => {
  // Payout Db Object Rest Api Router
  const payoutMcpRouter = [];
  // getPayout controller
  payoutMcpRouter.push(require("./get-payout")(headers));
  // createPayout controller
  payoutMcpRouter.push(require("./create-payout")(headers));
  // updatePayout controller
  payoutMcpRouter.push(require("./update-payout")(headers));
  // deletePayout controller
  payoutMcpRouter.push(require("./delete-payout")(headers));
  // listPayouts controller
  payoutMcpRouter.push(require("./list-payouts")(headers));
  return payoutMcpRouter;
};
