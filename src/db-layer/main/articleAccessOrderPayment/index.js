const utils = require("./utils");

module.exports = {
  dbGetPayment: require("./dbGetPayment"),
  dbGetPaymentbyorderid: require("./dbGetPaymentbyorderid"),
  dbGetPaymentbypaymentid: require("./dbGetPaymentbypaymentid"),
  dbCreatePayment: require("./dbCreatePayment"),
  dbUpdatePayment: require("./dbUpdatePayment"),
  dbListPayments: require("./dbListPayments"),
  dbDeletePayment: require("./dbDeletePayment"),
  createArticleAccessOrderPayment: utils.createArticleAccessOrderPayment,
  getIdListOfArticleAccessOrderPaymentByField:
    utils.getIdListOfArticleAccessOrderPaymentByField,
  getArticleAccessOrderPaymentById: utils.getArticleAccessOrderPaymentById,
  getArticleAccessOrderPaymentAggById:
    utils.getArticleAccessOrderPaymentAggById,
  getArticleAccessOrderPaymentListByQuery:
    utils.getArticleAccessOrderPaymentListByQuery,
  getArticleAccessOrderPaymentStatsByQuery:
    utils.getArticleAccessOrderPaymentStatsByQuery,
  getArticleAccessOrderPaymentByQuery:
    utils.getArticleAccessOrderPaymentByQuery,
  updateArticleAccessOrderPaymentById:
    utils.updateArticleAccessOrderPaymentById,
  updateArticleAccessOrderPaymentByIdList:
    utils.updateArticleAccessOrderPaymentByIdList,
  updateArticleAccessOrderPaymentByQuery:
    utils.updateArticleAccessOrderPaymentByQuery,
  deleteArticleAccessOrderPaymentById:
    utils.deleteArticleAccessOrderPaymentById,
  deleteArticleAccessOrderPaymentByQuery:
    utils.deleteArticleAccessOrderPaymentByQuery,
  getArticleAccessOrderPaymentByOrderId:
    utils.getArticleAccessOrderPaymentByOrderId,
};
