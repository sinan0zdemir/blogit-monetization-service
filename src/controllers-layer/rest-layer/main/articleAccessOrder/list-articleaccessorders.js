const { ListArticleAccessOrdersManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class ListArticleAccessOrdersRestController extends MonetizationRestController {
  constructor(req, res) {
    super("listArticleAccessOrders", "listarticleaccessorders", req, res);
    this.dataName = "articleAccessOrders";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListArticleAccessOrdersManager(this._req, "rest");
  }
}

const listArticleAccessOrders = async (req, res, next) => {
  const listArticleAccessOrdersRestController =
    new ListArticleAccessOrdersRestController(req, res);
  try {
    await listArticleAccessOrdersRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listArticleAccessOrders;
