const MonetizationLedgerManager = require("./MonetizationLedgerManager");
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
const { dbGetMonetizationledger } = require("dbLayer");

class GetMonetizationLedgerManager extends MonetizationLedgerManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getMonetizationLedger",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "monetizationLedger";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.monetizationLedgerId = this.monetizationLedgerId;
  }

  readRestParameters(request) {
    this.monetizationLedgerId = request.params?.monetizationLedgerId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.monetizationLedgerId = request.mcpParams.monetizationLedgerId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.monetizationLedgerId == null) {
      throw new BadRequestError("errMsg_monetizationLedgerIdisRequired");
    }

    // ID
    if (
      this.monetizationLedgerId &&
      !isValidObjectId(this.monetizationLedgerId) &&
      !isValidUUID(this.monetizationLedgerId)
    ) {
      throw new BadRequestError("errMsg_monetizationLedgerIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.monetizationLedger?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetMonetizationledger function to get the monetizationledger and return the result to the controller
    const monetizationledger = await dbGetMonetizationledger(this);

    return monetizationledger;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.monetizationLedgerId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToSequelizeQuery } = require("common");

    const routeQuery = await this.getRouteQuery();

    return convertUserQueryToSequelizeQuery(routeQuery);
  }
}

module.exports = GetMonetizationLedgerManager;
