const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const MonetizationServiceManager = require("../../service-manager/MonetizationServiceManager");

/* Base Class For the Crud Routes Of DbObject Payout */
class PayoutManager extends MonetizationServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "payout";
    this.modelName = "Payout";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = PayoutManager;
