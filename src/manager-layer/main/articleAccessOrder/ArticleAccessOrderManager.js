const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const ArticleAccessOrderCheckout = require("../../checkout/articleAccessOrder-checkout");

const MonetizationServiceManager = require("../../service-manager/MonetizationServiceManager");

/* Base Class For the Crud Routes Of DbObject ArticleAccessOrder */
class ArticleAccessOrderManager extends MonetizationServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "articleAccessOrder";
    this.modelName = "ArticleAccessOrder";

    this.checkoutManager = new ArticleAccessOrderCheckout(
      "articleAccessOrder",
      this,
    );
    this.checkoutOrderStatus = 0;
    this.checkoutManager.createPaymentGate();
  }

  toJSON() {
    const jsonObj = super.toJSON();

    jsonObj.paymentGateName = this.checkoutManager?.paymentGate?.gateName;

    return jsonObj;
  }

  getOrderId() {
    return this.articleAccessOrderId;
  }

  async checkoutUpdated(statusLiteral) {
    switch (statusLiteral) {
      case "started":
        await this.checkoutStarted();
        break;
      case "canceled":
        await this.checkoutCanceled();
        break;
      case "failed":
        await this.checkoutFailed();
        break;
      case "success":
        await this.checkoutDone();
        break;
      default:
        await this.checkoutFailed();
        break;
    }
  }

  async checkoutStarted() {
    this.status = paymentResultStarted;
  }

  async checkoutCanceled() {
    this.status = null;
  }

  async checkoutFailed() {
    this.status = null;
  }

  async checkoutDone() {
    this.status = null;
  }

  getCheckoutParameters(userParams) {
    const description = `Access to premium article ${this.articleAccessOrder.articleId}`;

    return {
      userId: this.session._USERID,
      fullname: this.session.fullname,
      email: this.session.email,
      description,
      amount: this.articleAccessOrder.price,
      currency: this.articleAccessOrder.currency,
      orderId: this.articleAccessOrder.id,
      metadata: {
        order: "Monetization-ArticleAccessOrder-order",
        orderId: this.articleAccessOrder.id,
        checkoutName: "articleAccessOrder",
      },
      storeCard: userParams?.storeCard,
      paymentUserParams: userParams,
      bodyParams: this.bodyParams,
    };
  }
}

module.exports = ArticleAccessOrderManager;
