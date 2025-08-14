const { GetPaymentByPaymentIdManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class GetPaymentByPaymentIdRestController extends MonetizationRestController {
  constructor(req, res) {
    super("getPaymentByPaymentId", "getpaymentbypaymentid", req, res);
    this.dataName = "articleAccessOrderPayment";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetPaymentByPaymentIdManager(this._req, "rest");
  }
}

const getPaymentByPaymentId = async (req, res, next) => {
  const getPaymentByPaymentIdRestController =
    new GetPaymentByPaymentIdRestController(req, res);
  try {
    await getPaymentByPaymentIdRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getPaymentByPaymentId;
