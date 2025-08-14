const { CreateEarningManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CreateEarningRestController extends MonetizationRestController {
  constructor(req, res) {
    super("createEarning", "createearning", req, res);
    this.dataName = "earning";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateEarningManager(this._req, "rest");
  }
}

const createEarning = async (req, res, next) => {
  const createEarningRestController = new CreateEarningRestController(req, res);
  try {
    await createEarningRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createEarning;
