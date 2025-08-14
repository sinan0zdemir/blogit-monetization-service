const EarningManager = require("./EarningManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const { EarningUpdatedPublisher } = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbUpdateEarning } = require("dbLayer");

class UpdateEarningManager extends EarningManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateEarning",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "earning";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.earningId = this.earningId;
    jsonObj.payoutId = this.payoutId;
  }

  readRestParameters(request) {
    this.earningId = request.params?.earningId;
    this.payoutId = request.body?.payoutId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.earningId = request.mcpParams.earningId;
    this.payoutId = request.mcpParams.payoutId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getEarningById } = require("dbLayer");
    this.earning = await getEarningById(this.earningId);
    if (!this.earning) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.earningId == null) {
      throw new BadRequestError("errMsg_earningIdisRequired");
    }

    // ID
    if (
      this.earningId &&
      !isValidObjectId(this.earningId) &&
      !isValidUUID(this.earningId)
    ) {
      throw new BadRequestError("errMsg_earningIdisNotAValidID");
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

    this.isOwner = this.earning?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateEarning function to update the earning and return the result to the controller
    const earning = await dbUpdateEarning(this);

    return earning;
  }

  async raiseEvent() {
    EarningUpdatedPublisher.Publish(this.output, this.session).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
  }

  async getRouteQuery() {
    return { $and: [{ id: this.earningId }, { isActive: true }] };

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
      payoutId: this.payoutId,
    };

    return dataClause;
  }
}

module.exports = UpdateEarningManager;
