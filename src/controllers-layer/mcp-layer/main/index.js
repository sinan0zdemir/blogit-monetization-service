module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    articleAccessOrderMcpRouter: require("./articleAccessOrder")(headers),
    earningMcpRouter: require("./earning")(headers),
    payoutMcpRouter: require("./payout")(headers),
    monetizationLedgerMcpRouter: require("./monetizationLedger")(headers),
    articleAccessOrderPaymentMcpRouter: require("./articleAccessOrderPayment")(
      headers,
    ),
    paymentCustomerMcpRouter: require("./paymentCustomer")(headers),
    paymentMethodMcpRouter: require("./paymentMethod")(headers),
  };
};
