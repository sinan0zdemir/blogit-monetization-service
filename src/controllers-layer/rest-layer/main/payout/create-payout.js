const { CreatePayoutManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CreatePayoutRestController extends MonetizationRestController {
  constructor(req, res) {
    super("createPayout", "createpayout", req, res);
    this.dataName = "payout";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreatePayoutManager(this._req, "rest");
  }
}

const createPayout = async (req, res, next) => {
  const createPayoutRestController = new CreatePayoutRestController(req, res);
  try {
    await createPayoutRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createPayout;
