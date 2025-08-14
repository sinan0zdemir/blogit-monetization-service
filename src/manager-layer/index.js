module.exports = {
  MonetizationServiceManager: require("./service-manager/MonetizationServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // ArticleAccessOrder Db Object
  GetArticleAccessOrderManager: require("./main/articleAccessOrder/get-articleaccessorder"),
  CreateArticleAccessOrderManager: require("./main/articleAccessOrder/create-articleaccessorder"),
  UpdateArticleAccessOrderManager: require("./main/articleAccessOrder/update-articleaccessorder"),
  DeleteArticleAccessOrderManager: require("./main/articleAccessOrder/delete-articleaccessorder"),
  ListArticleAccessOrdersManager: require("./main/articleAccessOrder/list-articleaccessorders"),
  CheckoutstartArticleAccessOrderManager: require("./main/articleAccessOrder/checkoutstart-articleaccessorder"),
  CheckoutcompleteArticleAccessOrderManager: require("./main/articleAccessOrder/checkoutcomplete-articleaccessorder"),
  CheckoutrefreshArticleAccessOrderManager: require("./main/articleAccessOrder/checkoutrefresh-articleaccessorder"),
  // Earning Db Object
  GetEarningManager: require("./main/earning/get-earning"),
  CreateEarningManager: require("./main/earning/create-earning"),
  UpdateEarningManager: require("./main/earning/update-earning"),
  DeleteEarningManager: require("./main/earning/delete-earning"),
  ListEarningsManager: require("./main/earning/list-earnings"),
  // Payout Db Object
  GetPayoutManager: require("./main/payout/get-payout"),
  CreatePayoutManager: require("./main/payout/create-payout"),
  UpdatePayoutManager: require("./main/payout/update-payout"),
  DeletePayoutManager: require("./main/payout/delete-payout"),
  ListPayoutsManager: require("./main/payout/list-payouts"),
  // MonetizationLedger Db Object
  GetMonetizationLedgerManager: require("./main/monetizationLedger/get-monetizationledger"),
  CreateMonetizationLedgerManager: require("./main/monetizationLedger/create-monetizationledger"),
  UpdateMonetizationLedgerManager: require("./main/monetizationLedger/update-monetizationledger"),
  DeleteMonetizationLedgerManager: require("./main/monetizationLedger/delete-monetizationledger"),
  ListMonetizationLedgerManager: require("./main/monetizationLedger/list-monetizationledger"),
  // ArticleAccessOrderPayment Db Object
  GetPaymentManager: require("./main/articleAccessOrderPayment/get-payment"),
  GetPaymentByOrderIdManager: require("./main/articleAccessOrderPayment/get-paymentbyorderid"),
  GetPaymentByPaymentIdManager: require("./main/articleAccessOrderPayment/get-paymentbypaymentid"),
  CreatePaymentManager: require("./main/articleAccessOrderPayment/create-payment"),
  UpdatePaymentManager: require("./main/articleAccessOrderPayment/update-payment"),
  ListPaymentsManager: require("./main/articleAccessOrderPayment/list-payments"),
  DeletePaymentManager: require("./main/articleAccessOrderPayment/delete-payment"),
  // PaymentCustomer Db Object
  GetCustomerByUserIdManager: require("./main/paymentCustomer/get-customerbyuserid"),
  ListCustomersManager: require("./main/paymentCustomer/list-customers"),
  // PaymentMethod Db Object
  ListethodsManager: require("./main/paymentMethod/listethods"),
};
