const express = require("express");

// ArticleAccessOrderPayment Db Object Rest Api Router
const articleAccessOrderPaymentRouter = express.Router();

// add ArticleAccessOrderPayment controllers

// getPayment controller
articleAccessOrderPaymentRouter.get(
  "/payment/:articleAccessOrderPaymentId",
  require("./get-payment"),
);
// getPaymentByOrderId controller
articleAccessOrderPaymentRouter.get(
  "/paymentbyorderid/:articleAccessOrderPaymentId",
  require("./get-paymentbyorderid"),
);
// getPaymentByPaymentId controller
articleAccessOrderPaymentRouter.get(
  "/paymentbypaymentid/:articleAccessOrderPaymentId",
  require("./get-paymentbypaymentid"),
);
// createPayment controller
articleAccessOrderPaymentRouter.post("/payment", require("./create-payment"));
// updatePayment controller
articleAccessOrderPaymentRouter.patch(
  "/payment/:articleAccessOrderPaymentId",
  require("./update-payment"),
);
// listPayments controller
articleAccessOrderPaymentRouter.get("/payments", require("./list-payments"));
// deletePayment controller
articleAccessOrderPaymentRouter.delete(
  "/payment/:articleAccessOrderPaymentId",
  require("./delete-payment"),
);

module.exports = articleAccessOrderPaymentRouter;
