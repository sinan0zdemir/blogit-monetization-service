const { UpdatePayoutManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class UpdatePayoutRestController extends MonetizationRestController {
  constructor(req, res) {
    super("updatePayout", "updatepayout", req, res);
    this.dataName = "payout";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdatePayoutManager(this._req, "rest");
  }
}

const updatePayout = async (req, res, next) => {
  const updatePayoutRestController = new UpdatePayoutRestController(req, res);
  try {
    await updatePayoutRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updatePayout;
