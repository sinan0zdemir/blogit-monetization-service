const { CheckoutstartArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CheckoutstartArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super(
      "checkoutstartArticleAccessOrder",
      "checkoutstartarticleaccessorder",
      req,
      res,
    );
    this.dataName = "articleAccessOrder";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new CheckoutstartArticleAccessOrderManager(this._req, "rest");
  }
}

const checkoutstartArticleAccessOrder = async (req, res, next) => {
  const checkoutstartArticleAccessOrderRestController =
    new CheckoutstartArticleAccessOrderRestController(req, res);
  try {
    await checkoutstartArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = checkoutstartArticleAccessOrder;
