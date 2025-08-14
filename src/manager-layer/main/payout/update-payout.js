const PayoutManager = require("./PayoutManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const { PayoutUpdatedPublisher } = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbUpdatePayout } = require("dbLayer");

class UpdatePayoutManager extends PayoutManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updatePayout",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "payout";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.payoutId = this.payoutId;
    jsonObj.amount = this.amount;
    jsonObj.stripePayoutId = this.stripePayoutId;
    jsonObj.status = this.status;
  }

  readRestParameters(request) {
    this.payoutId = request.params?.payoutId;
    this.amount = request.body?.amount;
    this.stripePayoutId = request.body?.stripePayoutId;
    this.status = request.body?.status;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.payoutId = request.mcpParams.payoutId;
    this.amount = request.mcpParams.amount;
    this.stripePayoutId = request.mcpParams.stripePayoutId;
    this.status = request.mcpParams.status;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getPayoutById } = require("dbLayer");
    this.payout = await getPayoutById(this.payoutId);
    if (!this.payout) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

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
    // make an awaited call to the dbUpdatePayout function to update the payout and return the result to the controller
    const payout = await dbUpdatePayout(this);

    return payout;
  }

  async raiseEvent() {
    PayoutUpdatedPublisher.Publish(this.output, this.session).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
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

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      amount: this.amount,
      stripePayoutId: this.stripePayoutId,
      status: this.status,
    };

    return dataClause;
  }
}

module.exports = UpdatePayoutManager;
