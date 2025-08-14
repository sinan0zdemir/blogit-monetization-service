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

const { PayoutQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getPayoutById = require("./utils/getPayoutById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdatePayoutCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, Payout, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdatePayout";
    this.nullResult = false;
    this.objectName = "payout";
    this.serviceLabel = "blogit-monetization-service";
    this.joinedCriteria = false;
    this.dbEvent = "blogit-monetization-service-dbevent-payout-updated";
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
    this.queryCacheInvalidator = new PayoutQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "payout",
      this.session,
      this.requestId,
    );
    const dbData = await getPayoutById(this.dbData.id);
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

const dbUpdatePayout = async (input) => {
  input.id = input.payoutId;
  const dbUpdateCommand = new DbUpdatePayoutCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdatePayout;
