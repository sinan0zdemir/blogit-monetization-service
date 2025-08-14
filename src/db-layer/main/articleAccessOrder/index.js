const utils = require("./utils");

module.exports = {
  dbGetArticleaccessorder: require("./dbGetArticleaccessorder"),
  dbCreateArticleaccessorder: require("./dbCreateArticleaccessorder"),
  dbUpdateArticleaccessorder: require("./dbUpdateArticleaccessorder"),
  dbDeleteArticleaccessorder: require("./dbDeleteArticleaccessorder"),
  dbListArticleaccessorders: require("./dbListArticleaccessorders"),
  dbCheckoutstartArticleaccessorder: require("./dbCheckoutstartArticleaccessorder"),
  dbCheckoutcompleteArticleaccessorder: require("./dbCheckoutcompleteArticleaccessorder"),
  dbCheckoutrefreshArticleaccessorder: require("./dbCheckoutrefreshArticleaccessorder"),
  createArticleAccessOrder: utils.createArticleAccessOrder,
  getIdListOfArticleAccessOrderByField:
    utils.getIdListOfArticleAccessOrderByField,
  getArticleAccessOrderById: utils.getArticleAccessOrderById,
  getArticleAccessOrderAggById: utils.getArticleAccessOrderAggById,
  getArticleAccessOrderListByQuery: utils.getArticleAccessOrderListByQuery,
  getArticleAccessOrderStatsByQuery: utils.getArticleAccessOrderStatsByQuery,
  getArticleAccessOrderByQuery: utils.getArticleAccessOrderByQuery,
  updateArticleAccessOrderById: utils.updateArticleAccessOrderById,
  updateArticleAccessOrderByIdList: utils.updateArticleAccessOrderByIdList,
  updateArticleAccessOrderByQuery: utils.updateArticleAccessOrderByQuery,
  deleteArticleAccessOrderById: utils.deleteArticleAccessOrderById,
  deleteArticleAccessOrderByQuery: utils.deleteArticleAccessOrderByQuery,
  updateArticleAccessOrderOrderStatusById:
    utils.updateArticleAccessOrderOrderStatusById,
};
