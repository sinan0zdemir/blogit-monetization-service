module.exports = {
  // main Database Crud Object Routes Manager Layer Classes
  // ArticleAccessOrder Db Object
  GetArticleAccessOrderManager: require("./articleAccessOrder/get-articleaccessorder"),
  CreateArticleAccessOrderManager: require("./articleAccessOrder/create-articleaccessorder"),
  UpdateArticleAccessOrderManager: require("./articleAccessOrder/update-articleaccessorder"),
  DeleteArticleAccessOrderManager: require("./articleAccessOrder/delete-articleaccessorder"),
  ListArticleAccessOrdersManager: require("./articleAccessOrder/list-articleaccessorders"),
  CheckoutstartArticleAccessOrderManager: require("./articleAccessOrder/checkoutstart-articleaccessorder"),
  CheckoutcompleteArticleAccessOrderManager: require("./articleAccessOrder/checkoutcomplete-articleaccessorder"),
  CheckoutrefreshArticleAccessOrderManager: require("./articleAccessOrder/checkoutrefresh-articleaccessorder"),
  // Earning Db Object
  GetEarningManager: require("./earning/get-earning"),
  CreateEarningManager: require("./earning/create-earning"),
  UpdateEarningManager: require("./earning/update-earning"),
  DeleteEarningManager: require("./earning/delete-earning"),
  ListEarningsManager: require("./earning/list-earnings"),
  // Payout Db Object
  GetPayoutManager: require("./payout/get-payout"),
  CreatePayoutManager: require("./payout/create-payout"),
  UpdatePayoutManager: require("./payout/update-payout"),
  DeletePayoutManager: require("./payout/delete-payout"),
  ListPayoutsManager: require("./payout/list-payouts"),
  // MonetizationLedger Db Object
  GetMonetizationLedgerManager: require("./monetizationLedger/get-monetizationledger"),
  CreateMonetizationLedgerManager: require("./monetizationLedger/create-monetizationledger"),
  UpdateMonetizationLedgerManager: require("./monetizationLedger/update-monetizationledger"),
  DeleteMonetizationLedgerManager: require("./monetizationLedger/delete-monetizationledger"),
  ListMonetizationLedgerManager: require("./monetizationLedger/list-monetizationledger"),
  // ArticleAccessOrderPayment Db Object
  GetPaymentManager: require("./articleAccessOrderPayment/get-payment"),
  GetPaymentByOrderIdManager: require("./articleAccessOrderPayment/get-paymentbyorderid"),
  GetPaymentByPaymentIdManager: require("./articleAccessOrderPayment/get-paymentbypaymentid"),
  CreatePaymentManager: require("./articleAccessOrderPayment/create-payment"),
  UpdatePaymentManager: require("./articleAccessOrderPayment/update-payment"),
  ListPaymentsManager: require("./articleAccessOrderPayment/list-payments"),
  DeletePaymentManager: require("./articleAccessOrderPayment/delete-payment"),
  // PaymentCustomer Db Object
  GetCustomerByUserIdManager: require("./paymentCustomer/get-customerbyuserid"),
  ListCustomersManager: require("./paymentCustomer/list-customers"),
  // PaymentMethod Db Object
  ListethodsManager: require("./paymentMethod/listethods"),
};
