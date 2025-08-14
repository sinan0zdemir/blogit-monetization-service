const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const {
  ArticleAccessOrder,
  Earning,
  Payout,
  MonetizationLedger,
  ArticleAccessOrderPayment,
  PaymentCustomer,
  PaymentMethod,
} = require("models");
const { Op } = require("sequelize");
const { sequelize } = require("common");

const { DBUpdateSequelizeCommand } = require("dbCommand");

const {
  MonetizationLedgerQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getMonetizationLedgerById = require("./utils/getMonetizationLedgerById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateMonetizationledgerCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, MonetizationLedger, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateMonetizationledger";
    this.nullResult = false;
    this.objectName = "monetizationLedger";
    this.serviceLabel = "blogit-monetization-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "blogit-monetization-service-dbevent-monetizationledger-updated";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async transposeResult() {
    // transpose dbData
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new MonetizationLedgerQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "monetizationLedger",
      this.session,
      this.requestId,
    );
    const dbData = await getMonetizationLedgerById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // ask about this should i rename the whereClause to dataClause???

  async setCalculatedFieldsAfterInstance(data) {
    const input = this.input;
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbUpdateMonetizationledger = async (input) => {
  input.id = input.monetizationLedgerId;
  const dbUpdateCommand = new DbUpdateMonetizationledgerCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateMonetizationledger;
