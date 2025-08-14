const { GetEarningManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetEarningRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getEarning", "getearning", req, res);
    this.dataName = "earning";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetEarningManager(this._req, "rest");
  }
}

const getEarning = async (req, res, next) => {
  const getEarningRestController = new GetEarningRestController(req, res);
  try {
    await getEarningRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getEarning;
