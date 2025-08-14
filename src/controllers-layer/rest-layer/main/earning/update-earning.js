const { UpdateEarningManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class UpdateEarningRestController extends MonetizationRestController {
  constructor(req, res) {
    super("updateEarning", "updateearning", req, res);
    this.dataName = "earning";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateEarningManager(this._req, "rest");
  }
}

const updateEarning = async (req, res, next) => {
  const updateEarningRestController = new UpdateEarningRestController(req, res);
  try {
    await updateEarningRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateEarning;
