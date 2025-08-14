const { GetPayoutManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetPayoutRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getPayout", "getpayout", req, res);
    this.dataName = "payout";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetPayoutManager(this._req, "rest");
  }
}

const getPayout = async (req, res, next) => {
  const getPayoutRestController = new GetPayoutRestController(req, res);
  try {
    await getPayoutRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getPayout;
