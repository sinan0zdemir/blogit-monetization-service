module.exports = (headers) => {
  // MonetizationLedger Db Object Rest Api Router
  const monetizationLedgerMcpRouter = [];
  // getMonetizationLedger controller
  monetizationLedgerMcpRouter.push(
    require("./get-monetizationledger")(headers),
  );
  // createMonetizationLedger controller
  monetizationLedgerMcpRouter.push(
    require("./create-monetizationledger")(headers),
  );
  // updateMonetizationLedger controller
  monetizationLedgerMcpRouter.push(
    require("./update-monetizationledger")(headers),
  );
  // deleteMonetizationLedger controller
  monetizationLedgerMcpRouter.push(
    require("./delete-monetizationledger")(headers),
  );
  // listMonetizationLedger controller
  monetizationLedgerMcpRouter.push(
    require("./list-monetizationledger")(headers),
  );
  return monetizationLedgerMcpRouter;
};
