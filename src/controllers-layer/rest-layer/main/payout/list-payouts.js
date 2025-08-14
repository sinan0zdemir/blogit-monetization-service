const { ListPayoutsManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class ListPayoutsRestController extends MonetizationRestController {
  constructor(req, res) {
    super("listPayouts", "listpayouts", req, res);
    this.dataName = "payouts";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListPayoutsManager(this._req, "rest");
  }
}

const listPayouts = async (req, res, next) => {
  const listPayoutsRestController = new ListPayoutsRestController(req, res);
  try {
    await listPayoutsRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listPayouts;
