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

const { EarningQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getEarningById = require("./utils/getEarningById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdateEarningCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, Earning, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdateEarning";
    this.nullResult = false;
    this.objectName = "earning";
    this.serviceLabel = "blogit-monetization-service";
    this.joinedCriteria = false;
    this.dbEvent = "blogit-monetization-service-dbevent-earning-updated";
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
    this.queryCacheInvalidator = new EarningQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "earning",
      this.session,
      this.requestId,
    );
    const dbData = await getEarningById(this.dbData.id);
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

const dbUpdateEarning = async (input) => {
  input.id = input.earningId;
  const dbUpdateCommand = new DbUpdateEarningCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateEarning;
