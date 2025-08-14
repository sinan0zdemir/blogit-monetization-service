const { CheckoutrefreshArticleAccessOrderManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CheckoutrefreshArticleAccessOrderRestController extends MonetizationRestController {
  constructor(req, res) {
    super(
      "checkoutrefreshArticleAccessOrder",
      "checkoutrefresharticleaccessorder",
      req,
      res,
    );
    this.dataName = "articleAccessOrder";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new CheckoutrefreshArticleAccessOrderManager(this._req, "rest");
  }
}

const checkoutrefreshArticleAccessOrder = async (req, res, next) => {
  const checkoutrefreshArticleAccessOrderRestController =
    new CheckoutrefreshArticleAccessOrderRestController(req, res);
  try {
    await checkoutrefreshArticleAccessOrderRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = checkoutrefreshArticleAccessOrder;
