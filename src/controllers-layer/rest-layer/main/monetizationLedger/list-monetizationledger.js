const { ListMonetizationLedgerManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class ListMonetizationLedgerRestController extends MonetizationRestController {
  constructor(req, res) {
    super("listMonetizationLedger", "listmonetizationledger", req, res);
    this.dataName = "monetizationLedgers";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListMonetizationLedgerManager(this._req, "rest");
  }
}

const listMonetizationLedger = async (req, res, next) => {
  const listMonetizationLedgerRestController =
    new ListMonetizationLedgerRestController(req, res);
  try {
    await listMonetizationLedgerRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listMonetizationLedger;
