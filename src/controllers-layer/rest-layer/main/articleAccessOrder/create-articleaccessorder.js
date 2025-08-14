const { CreateArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CreateArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super("createArticleAccessOrder", "createarticleaccessorder", req, res);
    this.dataName = "articleAccessOrder";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateArticleAccessOrderManager(this._req, "rest");
  }
}

const createArticleAccessOrder = async (req, res, next) => {
  const createArticleAccessOrderRestController =
    new CreateArticleAccessOrderRestController(req, res);
  try {
    await createArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createArticleAccessOrder;
