const PayoutManager = require("./PayoutManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const { PayoutCreatedPublisher } = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCreatePayout } = require("dbLayer");

class CreatePayoutManager extends PayoutManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createPayout",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "payout";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.beneficiaryType = this.beneficiaryType;
    jsonObj.beneficiaryId = this.beneficiaryId;
    jsonObj.amount = this.amount;
    jsonObj.currency = this.currency;
    jsonObj.scheduledAt = this.scheduledAt;
    jsonObj.stripePayoutId = this.stripePayoutId;
    jsonObj.status = this.status;
  }

  readRestParameters(request) {
    this.beneficiaryType = request.body?.beneficiaryType;
    this.beneficiaryId = request.body?.beneficiaryId;
    this.amount = request.body?.amount;
    this.currency = request.body?.currency;
    this.scheduledAt = request.body?.scheduledAt;
    this.stripePayoutId = request.body?.stripePayoutId;
    this.status = request.body?.status;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.beneficiaryType = request.mcpParams.beneficiaryType;
    this.beneficiaryId = request.mcpParams.beneficiaryId;
    this.amount = request.mcpParams.amount;
    this.currency = request.mcpParams.currency;
    this.scheduledAt = request.mcpParams.scheduledAt;
    this.stripePayoutId = request.mcpParams.stripePayoutId;
    this.status = request.mcpParams.status;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.beneficiaryType == null) {
      throw new BadRequestError("errMsg_beneficiaryTypeisRequired");
    }

    if (this.beneficiaryId == null) {
      throw new BadRequestError("errMsg_beneficiaryIdisRequired");
    }

    if (this.amount == null) {
      throw new BadRequestError("errMsg_amountisRequired");
    }

    if (this.currency == null) {
      throw new BadRequestError("errMsg_currencyisRequired");
    }

    if (this.scheduledAt == null) {
      throw new BadRequestError("errMsg_scheduledAtisRequired");
    }

    if (this.status == null) {
      throw new BadRequestError("errMsg_statusisRequired");
    }

    // ID
    if (
      this.beneficiaryId &&
      !isValidObjectId(this.beneficiaryId) &&
      !isValidUUID(this.beneficiaryId)
    ) {
      throw new BadRequestError("errMsg_beneficiaryIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.payout?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreatePayout function to create the payout and return the result to the controller
    const payout = await dbCreatePayout(this);

    return payout;
  }

  async raiseEvent() {
    PayoutCreatedPublisher.Publish(this.output, this.session).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.payoutId = this.id;
    if (!this.payoutId) this.payoutId = newUUID(false);

    const dataClause = {
      id: this.payoutId,
      beneficiaryType: this.beneficiaryType,
      beneficiaryId: this.beneficiaryId,
      amount: this.amount,
      currency: this.currency,
      scheduledAt: this.scheduledAt,
      stripePayoutId: this.stripePayoutId,
      status: this.status,
    };

    return dataClause;
  }
}

module.exports = CreatePayoutManager;
