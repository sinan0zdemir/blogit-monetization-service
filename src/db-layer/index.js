const mainFunctions = require("./main");

module.exports = {
  // main Database
  // ArticleAccessOrder Db Object
  dbGetArticleaccessorder: mainFunctions.dbGetArticleaccessorder,
  dbCreateArticleaccessorder: mainFunctions.dbCreateArticleaccessorder,
  dbUpdateArticleaccessorder: mainFunctions.dbUpdateArticleaccessorder,
  dbDeleteArticleaccessorder: mainFunctions.dbDeleteArticleaccessorder,
  dbListArticleaccessorders: mainFunctions.dbListArticleaccessorders,
  dbCheckoutstartArticleaccessorder:
    mainFunctions.dbCheckoutstartArticleaccessorder,
  dbCheckoutcompleteArticleaccessorder:
    mainFunctions.dbCheckoutcompleteArticleaccessorder,
  dbCheckoutrefreshArticleaccessorder:
    mainFunctions.dbCheckoutrefreshArticleaccessorder,
  createArticleAccessOrder: mainFunctions.createArticleAccessOrder,
  getIdListOfArticleAccessOrderByField:
    mainFunctions.getIdListOfArticleAccessOrderByField,
  getArticleAccessOrderById: mainFunctions.getArticleAccessOrderById,
  getArticleAccessOrderAggById: mainFunctions.getArticleAccessOrderAggById,
  getArticleAccessOrderListByQuery:
    mainFunctions.getArticleAccessOrderListByQuery,
  getArticleAccessOrderStatsByQuery:
    mainFunctions.getArticleAccessOrderStatsByQuery,
  getArticleAccessOrderByQuery: mainFunctions.getArticleAccessOrderByQuery,
  updateArticleAccessOrderById: mainFunctions.updateArticleAccessOrderById,
  updateArticleAccessOrderByIdList:
    mainFunctions.updateArticleAccessOrderByIdList,
  updateArticleAccessOrderByQuery:
    mainFunctions.updateArticleAccessOrderByQuery,
  deleteArticleAccessOrderById: mainFunctions.deleteArticleAccessOrderById,
  deleteArticleAccessOrderByQuery:
    mainFunctions.deleteArticleAccessOrderByQuery,
  updateArticleAccessOrderOrderStatusById:
    mainFunctions.updateArticleAccessOrderOrderStatusById,
  // Earning Db Object
  dbGetEarning: mainFunctions.dbGetEarning,
  dbCreateEarning: mainFunctions.dbCreateEarning,
  dbUpdateEarning: mainFunctions.dbUpdateEarning,
  dbDeleteEarning: mainFunctions.dbDeleteEarning,
  dbListEarnings: mainFunctions.dbListEarnings,
  createEarning: mainFunctions.createEarning,
  getIdListOfEarningByField: mainFunctions.getIdListOfEarningByField,
  getEarningById: mainFunctions.getEarningById,
  getEarningAggById: mainFunctions.getEarningAggById,
  getEarningListByQuery: mainFunctions.getEarningListByQuery,
  getEarningStatsByQuery: mainFunctions.getEarningStatsByQuery,
  getEarningByQuery: mainFunctions.getEarningByQuery,
  updateEarningById: mainFunctions.updateEarningById,
  updateEarningByIdList: mainFunctions.updateEarningByIdList,
  updateEarningByQuery: mainFunctions.updateEarningByQuery,
  deleteEarningById: mainFunctions.deleteEarningById,
  deleteEarningByQuery: mainFunctions.deleteEarningByQuery,
  // Payout Db Object
  dbGetPayout: mainFunctions.dbGetPayout,
  dbCreatePayout: mainFunctions.dbCreatePayout,
  dbUpdatePayout: mainFunctions.dbUpdatePayout,
  dbDeletePayout: mainFunctions.dbDeletePayout,
  dbListPayouts: mainFunctions.dbListPayouts,
  createPayout: mainFunctions.createPayout,
  getIdListOfPayoutByField: mainFunctions.getIdListOfPayoutByField,
  getPayoutById: mainFunctions.getPayoutById,
  getPayoutAggById: mainFunctions.getPayoutAggById,
  getPayoutListByQuery: mainFunctions.getPayoutListByQuery,
  getPayoutStatsByQuery: mainFunctions.getPayoutStatsByQuery,
  getPayoutByQuery: mainFunctions.getPayoutByQuery,
  updatePayoutById: mainFunctions.updatePayoutById,
  updatePayoutByIdList: mainFunctions.updatePayoutByIdList,
  updatePayoutByQuery: mainFunctions.updatePayoutByQuery,
  deletePayoutById: mainFunctions.deletePayoutById,
  deletePayoutByQuery: mainFunctions.deletePayoutByQuery,
  // MonetizationLedger Db Object
  dbGetMonetizationledger: mainFunctions.dbGetMonetizationledger,
  dbCreateMonetizationledger: mainFunctions.dbCreateMonetizationledger,
  dbUpdateMonetizationledger: mainFunctions.dbUpdateMonetizationledger,
  dbDeleteMonetizationledger: mainFunctions.dbDeleteMonetizationledger,
  dbListMonetizationledger: mainFunctions.dbListMonetizationledger,
  createMonetizationLedger: mainFunctions.createMonetizationLedger,
  getIdListOfMonetizationLedgerByField:
    mainFunctions.getIdListOfMonetizationLedgerByField,
  getMonetizationLedgerById: mainFunctions.getMonetizationLedgerById,
  getMonetizationLedgerAggById: mainFunctions.getMonetizationLedgerAggById,
  getMonetizationLedgerListByQuery:
    mainFunctions.getMonetizationLedgerListByQuery,
  getMonetizationLedgerStatsByQuery:
    mainFunctions.getMonetizationLedgerStatsByQuery,
  getMonetizationLedgerByQuery: mainFunctions.getMonetizationLedgerByQuery,
  updateMonetizationLedgerById: mainFunctions.updateMonetizationLedgerById,
  updateMonetizationLedgerByIdList:
    mainFunctions.updateMonetizationLedgerByIdList,
  updateMonetizationLedgerByQuery:
    mainFunctions.updateMonetizationLedgerByQuery,
  deleteMonetizationLedgerById: mainFunctions.deleteMonetizationLedgerById,
  deleteMonetizationLedgerByQuery:
    mainFunctions.deleteMonetizationLedgerByQuery,
  // ArticleAccessOrderPayment Db Object
  dbGetPayment: mainFunctions.dbGetPayment,
  dbGetPaymentbyorderid: mainFunctions.dbGetPaymentbyorderid,
  dbGetPaymentbypaymentid: mainFunctions.dbGetPaymentbypaymentid,
  dbCreatePayment: mainFunctions.dbCreatePayment,
  dbUpdatePayment: mainFunctions.dbUpdatePayment,
  dbListPayments: mainFunctions.dbListPayments,
  dbDeletePayment: mainFunctions.dbDeletePayment,
  createArticleAccessOrderPayment:
    mainFunctions.createArticleAccessOrderPayment,
  getIdListOfArticleAccessOrderPaymentByField:
    mainFunctions.getIdListOfArticleAccessOrderPaymentByField,
  getArticleAccessOrderPaymentById:
    mainFunctions.getArticleAccessOrderPaymentById,
  getArticleAccessOrderPaymentAggById:
    mainFunctions.getArticleAccessOrderPaymentAggById,
  getArticleAccessOrderPaymentListByQuery:
    mainFunctions.getArticleAccessOrderPaymentListByQuery,
  getArticleAccessOrderPaymentStatsByQuery:
    mainFunctions.getArticleAccessOrderPaymentStatsByQuery,
  getArticleAccessOrderPaymentByQuery:
    mainFunctions.getArticleAccessOrderPaymentByQuery,
  updateArticleAccessOrderPaymentById:
    mainFunctions.updateArticleAccessOrderPaymentById,
  updateArticleAccessOrderPaymentByIdList:
    mainFunctions.updateArticleAccessOrderPaymentByIdList,
  updateArticleAccessOrderPaymentByQuery:
    mainFunctions.updateArticleAccessOrderPaymentByQuery,
  deleteArticleAccessOrderPaymentById:
    mainFunctions.deleteArticleAccessOrderPaymentById,
  deleteArticleAccessOrderPaymentByQuery:
    mainFunctions.deleteArticleAccessOrderPaymentByQuery,
  getArticleAccessOrderPaymentByOrderId:
    mainFunctions.getArticleAccessOrderPaymentByOrderId,
  // PaymentCustomer Db Object
  dbGetCustomerbyuserid: mainFunctions.dbGetCustomerbyuserid,
  dbListCustomers: mainFunctions.dbListCustomers,
  createPaymentCustomer: mainFunctions.createPaymentCustomer,
  getIdListOfPaymentCustomerByField:
    mainFunctions.getIdListOfPaymentCustomerByField,
  getPaymentCustomerById: mainFunctions.getPaymentCustomerById,
  getPaymentCustomerAggById: mainFunctions.getPaymentCustomerAggById,
  getPaymentCustomerListByQuery: mainFunctions.getPaymentCustomerListByQuery,
  getPaymentCustomerStatsByQuery: mainFunctions.getPaymentCustomerStatsByQuery,
  getPaymentCustomerByQuery: mainFunctions.getPaymentCustomerByQuery,
  updatePaymentCustomerById: mainFunctions.updatePaymentCustomerById,
  updatePaymentCustomerByIdList: mainFunctions.updatePaymentCustomerByIdList,
  updatePaymentCustomerByQuery: mainFunctions.updatePaymentCustomerByQuery,
  deletePaymentCustomerById: mainFunctions.deletePaymentCustomerById,
  deletePaymentCustomerByQuery: mainFunctions.deletePaymentCustomerByQuery,
  getPaymentCustomerByUserId: mainFunctions.getPaymentCustomerByUserId,
  getPaymentCustomerByCustomerId: mainFunctions.getPaymentCustomerByCustomerId,
  // PaymentMethod Db Object
  dbDoListethods: mainFunctions.dbDoListethods,
  createPaymentMethod: mainFunctions.createPaymentMethod,
  getIdListOfPaymentMethodByField:
    mainFunctions.getIdListOfPaymentMethodByField,
  getPaymentMethodById: mainFunctions.getPaymentMethodById,
  getPaymentMethodAggById: mainFunctions.getPaymentMethodAggById,
  getPaymentMethodListByQuery: mainFunctions.getPaymentMethodListByQuery,
  getPaymentMethodStatsByQuery: mainFunctions.getPaymentMethodStatsByQuery,
  getPaymentMethodByQuery: mainFunctions.getPaymentMethodByQuery,
  updatePaymentMethodById: mainFunctions.updatePaymentMethodById,
  updatePaymentMethodByIdList: mainFunctions.updatePaymentMethodByIdList,
  updatePaymentMethodByQuery: mainFunctions.updatePaymentMethodByQuery,
  deletePaymentMethodById: mainFunctions.deletePaymentMethodById,
  deletePaymentMethodByQuery: mainFunctions.deletePaymentMethodByQuery,
  getPaymentMethodByPaymentMethodId:
    mainFunctions.getPaymentMethodByPaymentMethodId,
  getPaymentMethodByUserId: mainFunctions.getPaymentMethodByUserId,
  getPaymentMethodByCustomerId: mainFunctions.getPaymentMethodByCustomerId,
};
