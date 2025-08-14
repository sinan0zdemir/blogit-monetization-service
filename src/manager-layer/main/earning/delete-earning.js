const EarningManager = require("./EarningManager");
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
const { dbDeleteEarning } = require("dbLayer");

class DeleteEarningManager extends EarningManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteEarning",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "earning";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.earningId = this.earningId;
  }

  readRestParameters(request) {
    this.earningId = request.params?.earningId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.earningId = request.mcpParams.earningId;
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
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.earning?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeleteEarning function to delete the earning and return the result to the controller
    const earning = await dbDeleteEarning(this);

    return earning;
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
}

module.exports = DeleteEarningManager;
