const { DeletePayoutManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class DeletePayoutRestController extends MonetizationRestController {
  constructor(req, res) {
    super("deletePayout", "deletepayout", req, res);
    this.dataName = "payout";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeletePayoutManager(this._req, "rest");
  }
}

const deletePayout = async (req, res, next) => {
  const deletePayoutRestController = new DeletePayoutRestController(req, res);
  try {
    await deletePayoutRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deletePayout;
