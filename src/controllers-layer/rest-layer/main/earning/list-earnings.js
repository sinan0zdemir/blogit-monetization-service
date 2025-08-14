const { ListEarningsManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class ListEarningsRestController extends MonetizationRestController {
  constructor(req, res) {
    super("listEarnings", "listearnings", req, res);
    this.dataName = "earnings";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListEarningsManager(this._req, "rest");
  }
}

const listEarnings = async (req, res, next) => {
  const listEarningsRestController = new ListEarningsRestController(req, res);
  try {
    await listEarningsRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listEarnings;
