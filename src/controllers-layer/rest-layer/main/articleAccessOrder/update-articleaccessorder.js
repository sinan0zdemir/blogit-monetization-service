const { UpdateArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class UpdateArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super("updateArticleAccessOrder", "updatearticleaccessorder", req, res);
    this.dataName = "articleAccessOrder";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateArticleAccessOrderManager(this._req, "rest");
  }
}

const updateArticleAccessOrder = async (req, res, next) => {
  const updateArticleAccessOrderRestController =
    new UpdateArticleAccessOrderRestController(req, res);
  try {
    await updateArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateArticleAccessOrder;
