module.exports = (headers) => {
  // ArticleAccessOrderPayment Db Object Rest Api Router
  const articleAccessOrderPaymentMcpRouter = [];
  // getPayment controller
  articleAccessOrderPaymentMcpRouter.push(require("./get-payment")(headers));
  // getPaymentByOrderId controller
  articleAccessOrderPaymentMcpRouter.push(
    require("./get-paymentbyorderid")(headers),
  );
  // getPaymentByPaymentId controller
  articleAccessOrderPaymentMcpRouter.push(
    require("./get-paymentbypaymentid")(headers),
  );
  // createPayment controller
  articleAccessOrderPaymentMcpRouter.push(require("./create-payment")(headers));
  // updatePayment controller
  articleAccessOrderPaymentMcpRouter.push(require("./update-payment")(headers));
  // listPayments controller
  articleAccessOrderPaymentMcpRouter.push(require("./list-payments")(headers));
  // deletePayment controller
  articleAccessOrderPaymentMcpRouter.push(require("./delete-payment")(headers));
  return articleAccessOrderPaymentMcpRouter;
};
