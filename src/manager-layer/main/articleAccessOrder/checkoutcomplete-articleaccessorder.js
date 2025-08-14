const ArticleAccessOrderManager = require("./ArticleAccessOrderManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const {
  ArticleaccessorderCheckoutcompletedPublisher,
} = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCheckoutcompleteArticleaccessorder } = require("dbLayer");

class CheckoutcompleteArticleAccessOrderManager extends ArticleAccessOrderManager {
  constructor(request, controllerType) {
    super(request, {
      name: "checkoutcompleteArticleAccessOrder",
      controllerType: controllerType,
      pagination: false,
      doCheckout: "complete",
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "articleAccessOrder";

    this.paymentUserParams =
      request.inputData?.paymentUserParams ?? request.body?.paymentUserParams;
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.articleAccessOrderId = this.articleAccessOrderId;
  }

  readRestParameters(request) {
    this.articleAccessOrderId = request.params?.articleAccessOrderId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.articleAccessOrderId = request.mcpParams.articleAccessOrderId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getArticleAccessOrderById } = require("dbLayer");
    this.articleAccessOrder = await getArticleAccessOrderById(
      this.articleAccessOrderId,
    );
    if (!this.articleAccessOrder) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.articleAccessOrderId == null) {
      throw new BadRequestError("errMsg_articleAccessOrderIdisRequired");
    }

    // ID
    if (
      this.articleAccessOrderId &&
      !isValidObjectId(this.articleAccessOrderId) &&
      !isValidUUID(this.articleAccessOrderId)
    ) {
      throw new BadRequestError("errMsg_articleAccessOrderIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.articleAccessOrder?.userId === this.session.userId;
  }

  async checkLayer3AuthValidations() {
    // check ownership of the record agianst the session user
    if (!this.isOwner) {
      throw new ForbiddenError("errMsg_articleAccessOrderCanBeAccessedByOwner");
    }

    //check "403" validations
  }

  async handleCheckout() {
    try {
      this.checkoutResult = await this.checkoutManager.completeCheckout(
        this.paymentUserParams,
      );
    } catch (err) {
      if (err instanceof PaymentGateError)
        this.checkoutResult = err.serializeError();
      else throw err;
    }
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCheckoutcompleteArticleaccessorder function to update the articleaccessorder and return the result to the controller
    const articleaccessorder = await dbCheckoutcompleteArticleaccessorder(this);

    return articleaccessorder;
  }

  async raiseEvent() {
    ArticleaccessorderCheckoutcompletedPublisher.Publish(
      this.output,
      this.session,
    ).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
  }

  async getRouteQuery() {
    return { $and: [{ id: this.articleAccessOrderId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      status: this.status,
      statusUpdateDate: this.statusUpdateDate,
    };

    return dataClause;
  }
}

module.exports = CheckoutcompleteArticleAccessOrderManager;
