const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const MonetizationServiceManager = require("../../service-manager/MonetizationServiceManager");

/* Base Class For the Crud Routes Of DbObject ArticleAccessOrderPayment */
class ArticleAccessOrderPaymentManager extends MonetizationServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "articleAccessOrderPayment";
    this.modelName = "ArticleAccessOrderPayment";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = ArticleAccessOrderPaymentManager;
