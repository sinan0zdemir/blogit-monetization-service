const articleAccessOrderFunctions = require("./articleAccessOrder");
const earningFunctions = require("./earning");
const payoutFunctions = require("./payout");
const monetizationLedgerFunctions = require("./monetizationLedger");
const articleAccessOrderPaymentFunctions = require("./articleAccessOrderPayment");
const paymentCustomerFunctions = require("./paymentCustomer");
const paymentMethodFunctions = require("./paymentMethod");

module.exports = {
  // main Database
  // ArticleAccessOrder Db Object
  dbGetArticleaccessorder: articleAccessOrderFunctions.dbGetArticleaccessorder,
  dbCreateArticleaccessorder:
    articleAccessOrderFunctions.dbCreateArticleaccessorder,
  dbUpdateArticleaccessorder:
    articleAccessOrderFunctions.dbUpdateArticleaccessorder,
  dbDeleteArticleaccessorder:
    articleAccessOrderFunctions.dbDeleteArticleaccessorder,
  dbListArticleaccessorders:
    articleAccessOrderFunctions.dbListArticleaccessorders,
  dbCheckoutstartArticleaccessorder:
    articleAccessOrderFunctions.dbCheckoutstartArticleaccessorder,
  dbCheckoutcompleteArticleaccessorder:
    articleAccessOrderFunctions.dbCheckoutcompleteArticleaccessorder,
  dbCheckoutrefreshArticleaccessorder:
    articleAccessOrderFunctions.dbCheckoutrefreshArticleaccessorder,
  createArticleAccessOrder:
    articleAccessOrderFunctions.createArticleAccessOrder,
  getIdListOfArticleAccessOrderByField:
    articleAccessOrderFunctions.getIdListOfArticleAccessOrderByField,
  getArticleAccessOrderById:
    articleAccessOrderFunctions.getArticleAccessOrderById,
  getArticleAccessOrderAggById:
    articleAccessOrderFunctions.getArticleAccessOrderAggById,
  getArticleAccessOrderListByQuery:
    articleAccessOrderFunctions.getArticleAccessOrderListByQuery,
  getArticleAccessOrderStatsByQuery:
    articleAccessOrderFunctions.getArticleAccessOrderStatsByQuery,
  getArticleAccessOrderByQuery:
    articleAccessOrderFunctions.getArticleAccessOrderByQuery,
  updateArticleAccessOrderById:
    articleAccessOrderFunctions.updateArticleAccessOrderById,
  updateArticleAccessOrderByIdList:
    articleAccessOrderFunctions.updateArticleAccessOrderByIdList,
  updateArticleAccessOrderByQuery:
    articleAccessOrderFunctions.updateArticleAccessOrderByQuery,
  deleteArticleAccessOrderById:
    articleAccessOrderFunctions.deleteArticleAccessOrderById,
  deleteArticleAccessOrderByQuery:
    articleAccessOrderFunctions.deleteArticleAccessOrderByQuery,
  updateArticleAccessOrderOrderStatusById:
    articleAccessOrderFunctions.updateArticleAccessOrderOrderStatusById,
  // Earning Db Object
  dbGetEarning: earningFunctions.dbGetEarning,
  dbCreateEarning: earningFunctions.dbCreateEarning,
  dbUpdateEarning: earningFunctions.dbUpdateEarning,
  dbDeleteEarning: earningFunctions.dbDeleteEarning,
  dbListEarnings: earningFunctions.dbListEarnings,
  createEarning: earningFunctions.createEarning,
  getIdListOfEarningByField: earningFunctions.getIdListOfEarningByField,
  getEarningById: earningFunctions.getEarningById,
  getEarningAggById: earningFunctions.getEarningAggById,
  getEarningListByQuery: earningFunctions.getEarningListByQuery,
  getEarningStatsByQuery: earningFunctions.getEarningStatsByQuery,
  getEarningByQuery: earningFunctions.getEarningByQuery,
  updateEarningById: earningFunctions.updateEarningById,
  updateEarningByIdList: earningFunctions.updateEarningByIdList,
  updateEarningByQuery: earningFunctions.updateEarningByQuery,
  deleteEarningById: earningFunctions.deleteEarningById,
  deleteEarningByQuery: earningFunctions.deleteEarningByQuery,
  // Payout Db Object
  dbGetPayout: payoutFunctions.dbGetPayout,
  dbCreatePayout: payoutFunctions.dbCreatePayout,
  dbUpdatePayout: payoutFunctions.dbUpdatePayout,
  dbDeletePayout: payoutFunctions.dbDeletePayout,
  dbListPayouts: payoutFunctions.dbListPayouts,
  createPayout: payoutFunctions.createPayout,
  getIdListOfPayoutByField: payoutFunctions.getIdListOfPayoutByField,
  getPayoutById: payoutFunctions.getPayoutById,
  getPayoutAggById: payoutFunctions.getPayoutAggById,
  getPayoutListByQuery: payoutFunctions.getPayoutListByQuery,
  getPayoutStatsByQuery: payoutFunctions.getPayoutStatsByQuery,
  getPayoutByQuery: payoutFunctions.getPayoutByQuery,
  updatePayoutById: payoutFunctions.updatePayoutById,
  updatePayoutByIdList: payoutFunctions.updatePayoutByIdList,
  updatePayoutByQuery: payoutFunctions.updatePayoutByQuery,
  deletePayoutById: payoutFunctions.deletePayoutById,
  deletePayoutByQuery: payoutFunctions.deletePayoutByQuery,
  // MonetizationLedger Db Object
  dbGetMonetizationledger: monetizationLedgerFunctions.dbGetMonetizationledger,
  dbCreateMonetizationledger:
    monetizationLedgerFunctions.dbCreateMonetizationledger,
  dbUpdateMonetizationledger:
    monetizationLedgerFunctions.dbUpdateMonetizationledger,
  dbDeleteMonetizationledger:
    monetizationLedgerFunctions.dbDeleteMonetizationledger,
  dbListMonetizationledger:
    monetizationLedgerFunctions.dbListMonetizationledger,
  createMonetizationLedger:
    monetizationLedgerFunctions.createMonetizationLedger,
  getIdListOfMonetizationLedgerByField:
    monetizationLedgerFunctions.getIdListOfMonetizationLedgerByField,
  getMonetizationLedgerById:
    monetizationLedgerFunctions.getMonetizationLedgerById,
  getMonetizationLedgerAggById:
    monetizationLedgerFunctions.getMonetizationLedgerAggById,
  getMonetizationLedgerListByQuery:
    monetizationLedgerFunctions.getMonetizationLedgerListByQuery,
  getMonetizationLedgerStatsByQuery:
    monetizationLedgerFunctions.getMonetizationLedgerStatsByQuery,
  getMonetizationLedgerByQuery:
    monetizationLedgerFunctions.getMonetizationLedgerByQuery,
  updateMonetizationLedgerById:
    monetizationLedgerFunctions.updateMonetizationLedgerById,
  updateMonetizationLedgerByIdList:
    monetizationLedgerFunctions.updateMonetizationLedgerByIdList,
  updateMonetizationLedgerByQuery:
    monetizationLedgerFunctions.updateMonetizationLedgerByQuery,
  deleteMonetizationLedgerById:
    monetizationLedgerFunctions.deleteMonetizationLedgerById,
  deleteMonetizationLedgerByQuery:
    monetizationLedgerFunctions.deleteMonetizationLedgerByQuery,
  // ArticleAccessOrderPayment Db Object
  dbGetPayment: articleAccessOrderPaymentFunctions.dbGetPayment,
  dbGetPaymentbyorderid:
    articleAccessOrderPaymentFunctions.dbGetPaymentbyorderid,
  dbGetPaymentbypaymentid:
    articleAccessOrderPaymentFunctions.dbGetPaymentbypaymentid,
  dbCreatePayment: articleAccessOrderPaymentFunctions.dbCreatePayment,
  dbUpdatePayment: articleAccessOrderPaymentFunctions.dbUpdatePayment,
  dbListPayments: articleAccessOrderPaymentFunctions.dbListPayments,
  dbDeletePayment: articleAccessOrderPaymentFunctions.dbDeletePayment,
  createArticleAccessOrderPayment:
    articleAccessOrderPaymentFunctions.createArticleAccessOrderPayment,
  getIdListOfArticleAccessOrderPaymentByField:
    articleAccessOrderPaymentFunctions.getIdListOfArticleAccessOrderPaymentByField,
  getArticleAccessOrderPaymentById:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentById,
  getArticleAccessOrderPaymentAggById:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentAggById,
  getArticleAccessOrderPaymentListByQuery:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentListByQuery,
  getArticleAccessOrderPaymentStatsByQuery:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentStatsByQuery,
  getArticleAccessOrderPaymentByQuery:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentByQuery,
  updateArticleAccessOrderPaymentById:
    articleAccessOrderPaymentFunctions.updateArticleAccessOrderPaymentById,
  updateArticleAccessOrderPaymentByIdList:
    articleAccessOrderPaymentFunctions.updateArticleAccessOrderPaymentByIdList,
  updateArticleAccessOrderPaymentByQuery:
    articleAccessOrderPaymentFunctions.updateArticleAccessOrderPaymentByQuery,
  deleteArticleAccessOrderPaymentById:
    articleAccessOrderPaymentFunctions.deleteArticleAccessOrderPaymentById,
  deleteArticleAccessOrderPaymentByQuery:
    articleAccessOrderPaymentFunctions.deleteArticleAccessOrderPaymentByQuery,
  getArticleAccessOrderPaymentByOrderId:
    articleAccessOrderPaymentFunctions.getArticleAccessOrderPaymentByOrderId,
  // PaymentCustomer Db Object
  dbGetCustomerbyuserid: paymentCustomerFunctions.dbGetCustomerbyuserid,
  dbListCustomers: paymentCustomerFunctions.dbListCustomers,
  createPaymentCustomer: paymentCustomerFunctions.createPaymentCustomer,
  getIdListOfPaymentCustomerByField:
    paymentCustomerFunctions.getIdListOfPaymentCustomerByField,
  getPaymentCustomerById: paymentCustomerFunctions.getPaymentCustomerById,
  getPaymentCustomerAggById: paymentCustomerFunctions.getPaymentCustomerAggById,
  getPaymentCustomerListByQuery:
    paymentCustomerFunctions.getPaymentCustomerListByQuery,
  getPaymentCustomerStatsByQuery:
    paymentCustomerFunctions.getPaymentCustomerStatsByQuery,
  getPaymentCustomerByQuery: paymentCustomerFunctions.getPaymentCustomerByQuery,
  updatePaymentCustomerById: paymentCustomerFunctions.updatePaymentCustomerById,
  updatePaymentCustomerByIdList:
    paymentCustomerFunctions.updatePaymentCustomerByIdList,
  updatePaymentCustomerByQuery:
    paymentCustomerFunctions.updatePaymentCustomerByQuery,
  deletePaymentCustomerById: paymentCustomerFunctions.deletePaymentCustomerById,
  deletePaymentCustomerByQuery:
    paymentCustomerFunctions.deletePaymentCustomerByQuery,
  getPaymentCustomerByUserId:
    paymentCustomerFunctions.getPaymentCustomerByUserId,
  getPaymentCustomerByCustomerId:
    paymentCustomerFunctions.getPaymentCustomerByCustomerId,
  // PaymentMethod Db Object
  dbDoListethods: paymentMethodFunctions.dbDoListethods,
  createPaymentMethod: paymentMethodFunctions.createPaymentMethod,
  getIdListOfPaymentMethodByField:
    paymentMethodFunctions.getIdListOfPaymentMethodByField,
  getPaymentMethodById: paymentMethodFunctions.getPaymentMethodById,
  getPaymentMethodAggById: paymentMethodFunctions.getPaymentMethodAggById,
  getPaymentMethodListByQuery:
    paymentMethodFunctions.getPaymentMethodListByQuery,
  getPaymentMethodStatsByQuery:
    paymentMethodFunctions.getPaymentMethodStatsByQuery,
  getPaymentMethodByQuery: paymentMethodFunctions.getPaymentMethodByQuery,
  updatePaymentMethodById: paymentMethodFunctions.updatePaymentMethodById,
  updatePaymentMethodByIdList:
    paymentMethodFunctions.updatePaymentMethodByIdList,
  updatePaymentMethodByQuery: paymentMethodFunctions.updatePaymentMethodByQuery,
  deletePaymentMethodById: paymentMethodFunctions.deletePaymentMethodById,
  deletePaymentMethodByQuery: paymentMethodFunctions.deletePaymentMethodByQuery,
  getPaymentMethodByPaymentMethodId:
    paymentMethodFunctions.getPaymentMethodByPaymentMethodId,
  getPaymentMethodByUserId: paymentMethodFunctions.getPaymentMethodByUserId,
  getPaymentMethodByCustomerId:
    paymentMethodFunctions.getPaymentMethodByCustomerId,
};
