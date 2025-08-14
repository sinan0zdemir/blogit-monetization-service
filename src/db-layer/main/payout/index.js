const utils = require("./utils");

module.exports = {
  dbGetPayout: require("./dbGetPayout"),
  dbCreatePayout: require("./dbCreatePayout"),
  dbUpdatePayout: require("./dbUpdatePayout"),
  dbDeletePayout: require("./dbDeletePayout"),
  dbListPayouts: require("./dbListPayouts"),
  createPayout: utils.createPayout,
  getIdListOfPayoutByField: utils.getIdListOfPayoutByField,
  getPayoutById: utils.getPayoutById,
  getPayoutAggById: utils.getPayoutAggById,
  getPayoutListByQuery: utils.getPayoutListByQuery,
  getPayoutStatsByQuery: utils.getPayoutStatsByQuery,
  getPayoutByQuery: utils.getPayoutByQuery,
  updatePayoutById: utils.updatePayoutById,
  updatePayoutByIdList: utils.updatePayoutByIdList,
  updatePayoutByQuery: utils.updatePayoutByQuery,
  deletePayoutById: utils.deletePayoutById,
  deletePayoutByQuery: utils.deletePayoutByQuery,
};
