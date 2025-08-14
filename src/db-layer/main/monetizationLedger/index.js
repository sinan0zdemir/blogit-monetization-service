const utils = require("./utils");

module.exports = {
  dbGetMonetizationledger: require("./dbGetMonetizationledger"),
  dbCreateMonetizationledger: require("./dbCreateMonetizationledger"),
  dbUpdateMonetizationledger: require("./dbUpdateMonetizationledger"),
  dbDeleteMonetizationledger: require("./dbDeleteMonetizationledger"),
  dbListMonetizationledger: require("./dbListMonetizationledger"),
  createMonetizationLedger: utils.createMonetizationLedger,
  getIdListOfMonetizationLedgerByField:
    utils.getIdListOfMonetizationLedgerByField,
  getMonetizationLedgerById: utils.getMonetizationLedgerById,
  getMonetizationLedgerAggById: utils.getMonetizationLedgerAggById,
  getMonetizationLedgerListByQuery: utils.getMonetizationLedgerListByQuery,
  getMonetizationLedgerStatsByQuery: utils.getMonetizationLedgerStatsByQuery,
  getMonetizationLedgerByQuery: utils.getMonetizationLedgerByQuery,
  updateMonetizationLedgerById: utils.updateMonetizationLedgerById,
  updateMonetizationLedgerByIdList: utils.updateMonetizationLedgerByIdList,
  updateMonetizationLedgerByQuery: utils.updateMonetizationLedgerByQuery,
  deleteMonetizationLedgerById: utils.deleteMonetizationLedgerById,
  deleteMonetizationLedgerByQuery: utils.deleteMonetizationLedgerByQuery,
};
