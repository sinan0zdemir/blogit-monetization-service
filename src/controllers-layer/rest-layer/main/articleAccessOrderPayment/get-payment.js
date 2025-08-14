const { GetPaymentManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetPaymentRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getPayment", "getpayment", req, res);
    this.dataName = "articleAccessOrderPayment";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetPaymentManager(this._req, "rest");
  }
}

const getPayment = async (req, res, next) => {
  const getPaymentRestController = new GetPaymentRestController(req, res);
  try {
    await getPaymentRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getPayment;
