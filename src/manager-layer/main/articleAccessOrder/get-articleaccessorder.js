const ArticleAccessOrderManager = require("./ArticleAccessOrderManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbGetArticleaccessorder } = require("dbLayer");

class GetArticleAccessOrderManager extends ArticleAccessOrderManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getArticleAccessOrder",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "articleAccessOrder";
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

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetArticleaccessorder function to get the articleaccessorder and return the result to the controller
    const articleaccessorder = await dbGetArticleaccessorder(this);

    return articleaccessorder;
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
}

module.exports = GetArticleAccessOrderManager;
