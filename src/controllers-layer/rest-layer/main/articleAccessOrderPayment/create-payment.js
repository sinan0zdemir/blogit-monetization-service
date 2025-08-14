const { CreatePaymentManager } = require("managers");

const MonetizationRestController = require("../../MonetizationServiceRestController");

class CreatePaymentRestController extends MonetizationRestController {
  constructor(req, res) {
    super("createPayment", "createpayment", req, res);
    this.dataName = "articleAccessOrderPayment";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreatePaymentManager(this._req, "rest");
  }
}

const createPayment = async (req, res, next) => {
  const createPaymentRestController = new CreatePaymentRestController(req, res);
  try {
    await createPaymentRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createPayment;
