const EarningManager = require("./EarningManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");
const { EarningCreatedPublisher } = require("../../route-events/publishers");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbCreateEarning } = require("dbLayer");

class CreateEarningManager extends EarningManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createEarning",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: true,
      hasShareToken: false,
    });

    this.dataName = "earning";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.articleAccessOrderId = this.articleAccessOrderId;
    jsonObj.beneficiaryType = this.beneficiaryType;
    jsonObj.beneficiaryId = this.beneficiaryId;
    jsonObj.amount = this.amount;
    jsonObj.currency = this.currency;
    jsonObj.payoutId = this.payoutId;
  }

  readRestParameters(request) {
    this.articleAccessOrderId = request.body?.articleAccessOrderId;
    this.beneficiaryType = request.body?.beneficiaryType;
    this.beneficiaryId = request.body?.beneficiaryId;
    this.amount = request.body?.amount;
    this.currency = request.body?.currency;
    this.payoutId = request.body?.payoutId;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.articleAccessOrderId = request.mcpParams.articleAccessOrderId;
    this.beneficiaryType = request.mcpParams.beneficiaryType;
    this.beneficiaryId = request.mcpParams.beneficiaryId;
    this.amount = request.mcpParams.amount;
    this.currency = request.mcpParams.currency;
    this.payoutId = request.mcpParams.payoutId;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.articleAccessOrderId == null) {
      throw new BadRequestError("errMsg_articleAccessOrderIdisRequired");
    }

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

    // ID
    if (
      this.articleAccessOrderId &&
      !isValidObjectId(this.articleAccessOrderId) &&
      !isValidUUID(this.articleAccessOrderId)
    ) {
      throw new BadRequestError("errMsg_articleAccessOrderIdisNotAValidID");
    }

    // ID
    if (
      this.beneficiaryId &&
      !isValidObjectId(this.beneficiaryId) &&
      !isValidUUID(this.beneficiaryId)
    ) {
      throw new BadRequestError("errMsg_beneficiaryIdisNotAValidID");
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
    // make an awaited call to the dbCreateEarning function to create the earning and return the result to the controller
    const earning = await dbCreateEarning(this);

    return earning;
  }

  async raiseEvent() {
    EarningCreatedPublisher.Publish(this.output, this.session).catch((err) => {
      console.log("Publisher Error in Rest Controller:", err);
    });
  }

  async getDataClause() {
    const { newUUID } = require("common");

    const { hashString } = require("common");

    if (this.id) this.earningId = this.id;
    if (!this.earningId) this.earningId = newUUID(false);

    const dataClause = {
      id: this.earningId,
      articleAccessOrderId: this.articleAccessOrderId,
      beneficiaryType: this.beneficiaryType,
      beneficiaryId: this.beneficiaryId,
      amount: this.amount,
      currency: this.currency,
      payoutId: this.payoutId,
    };

    return dataClause;
  }
}

module.exports = CreateEarningManager;
