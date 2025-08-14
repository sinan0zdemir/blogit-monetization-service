const ArticleAccessOrderPaymentManager = require("./ArticleAccessOrderPaymentManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const { PaymentDeletedPublisher } = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbDeletePayment } = require("dbLayer");

class DeletePaymentManager extends ArticleAccessOrderPaymentManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deletePayment",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "articleAccessOrderPayment";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.articleAccessOrderPaymentId = this.articleAccessOrderPaymentId;
  }

  readRestParameters(request) {
    this.articleAccessOrderPaymentId =
      request.params?.articleAccessOrderPaymentId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.articleAccessOrderPaymentId =
      request.mcpParams.articleAccessOrderPaymentId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getArticleAccessOrderPaymentById } = require("dbLayer");
    this.articleAccessOrderPayment = await getArticleAccessOrderPaymentById(
      this.articleAccessOrderPaymentId,
    );
    if (!this.articleAccessOrderPayment) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.articleAccessOrderPaymentId == null) {
      throw new BadRequestError("errMsg_articleAccessOrderPaymentIdisRequired");
    }

    // ID
    if (
      this.articleAccessOrderPaymentId &&
      !isValidObjectId(this.articleAccessOrderPaymentId) &&
      !isValidUUID(this.articleAccessOrderPaymentId)
    ) {
      throw new BadRequestError(
        "errMsg_articleAccessOrderPaymentIdisNotAValidID",
      );
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner =
      this.articleAccessOrderPayment?.ownerId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeletePayment function to delete the payment and return the result to the controller
    const payment = await dbDeletePayment(this);

    return payment;
  }

  async raiseEvent() {
    PaymentDeletedPublisher.Publish(this.output, this.session).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
  }

  async getRouteQuery() {
    return {
      $and: [{ id: this.articleAccessOrderPaymentId }, { isActive: true }],
    };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = DeletePaymentManager;
