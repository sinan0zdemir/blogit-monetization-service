const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const MonetizationServiceManager = require("../../service-manager/MonetizationServiceManager");

/* Base Class For the Crud Routes Of DbObject MonetizationLedger */
class MonetizationLedgerManager extends MonetizationServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "monetizationLedger";
    this.modelName = "MonetizationLedger";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = MonetizationLedgerManager;
