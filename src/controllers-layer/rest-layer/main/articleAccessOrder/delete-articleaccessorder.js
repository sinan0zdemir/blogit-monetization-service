const { DeleteArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class DeleteArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super("deleteArticleAccessOrder", "deletearticleaccessorder", req, res);
    this.dataName = "articleAccessOrder";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteArticleAccessOrderManager(this._req, "rest");
  }
}

const deleteArticleAccessOrder = async (req, res, next) => {
  const deleteArticleAccessOrderRestController =
    new DeleteArticleAccessOrderRestController(req, res);
  try {
    await deleteArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteArticleAccessOrder;
