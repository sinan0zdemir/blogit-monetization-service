const PayoutManager = require("./PayoutManager");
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
const { dbGetPayout } = require("dbLayer");

class GetPayoutManager extends PayoutManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getPayout",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "payout";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.payoutId = this.payoutId;
  }

  readRestParameters(request) {
    this.payoutId = request.params?.payoutId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.payoutId = request.mcpParams.payoutId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.payoutId == null) {
      throw new BadRequestError("errMsg_payoutIdisRequired");
    }

    // ID
    if (
      this.payoutId &&
      !isValidObjectId(this.payoutId) &&
      !isValidUUID(this.payoutId)
    ) {
      throw new BadRequestError("errMsg_payoutIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.payout?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetPayout function to get the payout and return the result to the controller
    const payout = await dbGetPayout(this);

    return payout;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.payoutId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = GetPayoutManager;
