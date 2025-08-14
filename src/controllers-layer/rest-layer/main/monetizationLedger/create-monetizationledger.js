const { CreateMonetizationLedgerManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CreateMonetizationLedgerRestController extends MonetizationRestController {
  constructor(req, res) {
    super("createMonetizationLedger", "createmonetizationledger", req, res);
    this.dataName = "monetizationLedger";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateMonetizationLedgerManager(this._req, "rest");
  }
}

const createMonetizationLedger = async (req, res, next) => {
  const createMonetizationLedgerRestController =
    new CreateMonetizationLedgerRestController(req, res);
  try {
    await createMonetizationLedgerRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createMonetizationLedger;
