const { CheckoutcompleteArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CheckoutcompleteArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super(
      "checkoutcompleteArticleAccessOrder",
      "checkoutcompletearticleaccessorder",
      req,
      res,
    );
    this.dataName = "articleAccessOrder";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new CheckoutcompleteArticleAccessOrderManager(this._req, "rest");
  }
}

const checkoutcompleteArticleAccessOrder = async (req, res, next) => {
  const checkoutcompleteArticleAccessOrderRestController =
    new CheckoutcompleteArticleAccessOrderRestController(req, res);
  try {
    await checkoutcompleteArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = checkoutcompleteArticleAccessOrder;
