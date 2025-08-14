const MonetizationLedgerManager = require("./MonetizationLedgerManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const {
  MonetizationledgerCreatedPublisher,
} = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCreateMonetizationledger } = require("dbLayer");

class CreateMonetizationLedgerManager extends MonetizationLedgerManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createMonetizationLedger",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "monetizationLedger";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.eventType = this.eventType;
    jsonObj.mainObjectType = this.mainObjectType;
    jsonObj.mainObjectId = this.mainObjectId;
    jsonObj.userId = this.userId;
    jsonObj.amount = this.amount;
    jsonObj.currency = this.currency;
    jsonObj.description = this.description;
    jsonObj.stripeEventId = this.stripeEventId;
  }

  readRestParameters(request) {
    this.eventType = request.body?.eventType;
    this.mainObjectType = request.body?.mainObjectType;
    this.mainObjectId = request.body?.mainObjectId;
    this.userId = request.body?.userId;
    this.amount = request.body?.amount;
    this.currency = request.body?.currency;
    this.description = request.body?.description;
    this.stripeEventId = request.body?.stripeEventId;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.eventType = request.mcpParams.eventType;
    this.mainObjectType = request.mcpParams.mainObjectType;
    this.mainObjectId = request.mcpParams.mainObjectId;
    this.userId = request.mcpParams.userId;
    this.amount = request.mcpParams.amount;
    this.currency = request.mcpParams.currency;
    this.description = request.mcpParams.description;
    this.stripeEventId = request.mcpParams.stripeEventId;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.eventType == null) {
      throw new BadRequestError("errMsg_eventTypeisRequired");
    }

    // ID
    if (
      this.mainObjectId &&
      !isValidObjectId(this.mainObjectId) &&
      !isValidUUID(this.mainObjectId)
    ) {
      throw new BadRequestError("errMsg_mainObjectIdisNotAValidID");
    }

    // ID
    if (
      this.userId &&
      !isValidObjectId(this.userId) &&
      !isValidUUID(this.userId)
    ) {
      throw new BadRequestError("errMsg_userIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.monetizationLedger?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateMonetizationledger function to create the monetizationledger and return the result to the controller
    const monetizationledger = await dbCreateMonetizationledger(this);

    return monetizationledger;
  }

  async raiseEvent() {
    MonetizationledgerCreatedPublisher.Publish(this.output, this.session).catch(
      (err) => {
        console.log("Publisher Error in Rest Controller:", err);
      },
    );
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.monetizationLedgerId = this.id;
    if (!this.monetizationLedgerId) this.monetizationLedgerId = newUUID(false);

    const dataClause = {
      id: this.monetizationLedgerId,
      eventType: this.eventType,
      mainObjectType: this.mainObjectType,
      mainObjectId: this.mainObjectId,
      userId: this.userId,
      amount: this.amount,
      currency: this.currency,
      description: this.description,
      stripeEventId: this.stripeEventId,
    };

    return dataClause;
  }
}

module.exports = CreateMonetizationLedgerManager;
