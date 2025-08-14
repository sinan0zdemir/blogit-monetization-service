const { UpdateMonetizationLedgerManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class UpdateMonetizationLedgerRestController extends MonetizationRestController {
  constructor(req, res) {
    super("updateMonetizationLedger", "updatemonetizationledger", req, res);
    this.dataName = "monetizationLedger";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateMonetizationLedgerManager(this._req, "rest");
  }
}

const updateMonetizationLedger = async (req, res, next) => {
  const updateMonetizationLedgerRestController =
    new UpdateMonetizationLedgerRestController(req, res);
  try {
    await updateMonetizationLedgerRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateMonetizationLedger;
