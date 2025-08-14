const { DeleteEarningManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class DeleteEarningRestController extends MonetizationRestController {
  constructor(req, res) {
    super("deleteEarning", "deleteearning", req, res);
    this.dataName = "earning";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteEarningManager(this._req, "rest");
  }
}

const deleteEarning = async (req, res, next) => {
  const deleteEarningRestController = new DeleteEarningRestController(req, res);
  try {
    await deleteEarningRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteEarning;
