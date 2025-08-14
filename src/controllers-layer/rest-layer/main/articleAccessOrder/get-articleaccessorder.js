const { GetArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getArticleAccessOrder", "getarticleaccessorder", req, res);
    this.dataName = "articleAccessOrder";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetArticleAccessOrderManager(this._req, "rest");
  }
}

const getArticleAccessOrder = async (req, res, next) => {
  const getArticleAccessOrderRestController =
    new GetArticleAccessOrderRestController(req, res);
  try {
    await getArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getArticleAccessOrder;
