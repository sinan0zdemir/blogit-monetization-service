const { DeleteMonetizationLedgerManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class DeleteMonetizationLedgerRestController extends MonetizationRestController {
  constructor(req, res) {
    super("deleteMonetizationLedger", "deletemonetizationledger", req, res);
    this.dataName = "monetizationLedger";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteMonetizationLedgerManager(this._req, "rest");
  }
}

const deleteMonetizationLedger = async (req, res, next) => {
  const deleteMonetizationLedgerRestController =
    new DeleteMonetizationLedgerRestController(req, res);
  try {
    await deleteMonetizationLedgerRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteMonetizationLedger;
