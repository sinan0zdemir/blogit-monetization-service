const ArticleAccessOrderManager = require("./ArticleAccessOrderManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const {
  ArticleaccessorderCreatedPublisher,
} = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCreateArticleaccessorder } = require("dbLayer");

class CreateArticleAccessOrderManager extends ArticleAccessOrderManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createArticleAccessOrder",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "articleAccessOrder";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.userId = this.userId;
    jsonObj.articleId = this.articleId;
    jsonObj.price = this.price;
    jsonObj.currency = this.currency;
    jsonObj.status = this.status;
    jsonObj.statusUpdateDate = this.statusUpdateDate;
  }

  readRestParameters(request) {
    this.userId = request.session?.userId;
    this.articleId = request.body?.articleId;
    this.price = request.body?.price;
    this.currency = request.body?.currency;
    this.status = request.body?.status;
    this.statusUpdateDate = request.body?.statusUpdateDate;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.userId = request.session.userId;
    this.articleId = request.mcpParams.articleId;
    this.price = request.mcpParams.price;
    this.currency = request.mcpParams.currency;
    this.status = request.mcpParams.status;
    this.statusUpdateDate = request.mcpParams.statusUpdateDate;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.userId == null) {
      throw new BadRequestError("errMsg_userIdisRequired");
    }

    if (this.articleId == null) {
      throw new BadRequestError("errMsg_articleIdisRequired");
    }

    if (this.price == null) {
      throw new BadRequestError("errMsg_priceisRequired");
    }

    if (this.currency == null) {
      throw new BadRequestError("errMsg_currencyisRequired");
    }

    if (this.status == null) {
      throw new BadRequestError("errMsg_statusisRequired");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }

    // ID
    if (
      this.articleId &&
      !isValidObjectId(this.articleId) &&
      !isValidUUID(this.articleId)
    ) {
      throw new BadRequestError("errMsg_articleIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.articleAccessOrder?.userId === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateArticleaccessorder function to create the articleaccessorder and return the result to the controller
    const articleaccessorder = await dbCreateArticleaccessorder(this);

    return articleaccessorder;
  }

  async raiseEvent() {
    ArticleaccessorderCreatedPublisher.Publish(this.output, this.session).catch(
      (err) => {
        console.log("Publisher Error in Rest Controller:", err);
      },
    );
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.articleAccessOrderId = this.id;
    if (!this.articleAccessOrderId) this.articleAccessOrderId = newUUID(false);

    const dataClause = {
      id: this.articleAccessOrderId,
      userId: this.userId,
      articleId: this.articleId,
      price: this.price,
      currency: this.currency,
      status: this.status,
      statusUpdateDate: this.statusUpdateDate,
    };

    return dataClause;
  }
}

module.exports = CreateArticleAccessOrderManager;
