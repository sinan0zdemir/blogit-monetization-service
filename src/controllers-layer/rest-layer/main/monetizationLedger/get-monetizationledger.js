const { GetMonetizationLedgerManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetMonetizationLedgerRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getMonetizationLedger", "getmonetizationledger", req, res);
    this.dataName = "monetizationLedger";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetMonetizationLedgerManager(this._req, "rest");
  }
}

const getMonetizationLedger = async (req, res, next) => {
  const getMonetizationLedgerRestController =
    new GetMonetizationLedgerRestController(req, res);
  try {
    await getMonetizationLedgerRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getMonetizationLedger;
