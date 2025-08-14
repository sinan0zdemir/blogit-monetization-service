const utils = require("./utils");

module.exports = {
  dbGetEarning: require("./dbGetEarning"),
  dbCreateEarning: require("./dbCreateEarning"),
  dbUpdateEarning: require("./dbUpdateEarning"),
  dbDeleteEarning: require("./dbDeleteEarning"),
  dbListEarnings: require("./dbListEarnings"),
  createEarning: utils.createEarning,
  getIdListOfEarningByField: utils.getIdListOfEarningByField,
  getEarningById: utils.getEarningById,
  getEarningAggById: utils.getEarningAggById,
  getEarningListByQuery: utils.getEarningListByQuery,
  getEarningStatsByQuery: utils.getEarningStatsByQuery,
  getEarningByQuery: utils.getEarningByQuery,
  updateEarningById: utils.updateEarningById,
  updateEarningByIdList: utils.updateEarningByIdList,
  updateEarningByQuery: utils.updateEarningByQuery,
  deleteEarningById: utils.deleteEarningById,
  deleteEarningByQuery: utils.deleteEarningByQuery,
};
