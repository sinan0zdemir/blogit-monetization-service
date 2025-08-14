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
  ArticleAccessOrderPaymentQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getArticleAccessOrderPaymentById = require("./utils/getArticleAccessOrderPaymentById");

//not
//should i ask this here? is &&false intentionally added?

class DbUpdatePaymentCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, ArticleAccessOrderPayment, instanceMode);
    this.isBulk = false;
    this.commandName = "dbUpdatePayment";
    this.nullResult = false;
    this.objectName = "articleAccessOrderPayment";
    this.serviceLabel = "blogit-monetization-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorderpayment-updated";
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
    this.queryCacheInvalidator =
      new ArticleAccessOrderPaymentQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "articleAccessOrderPayment",
      this.session,
      this.requestId,
    );
    const dbData = await getArticleAccessOrderPaymentById(this.dbData.id);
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

const dbUpdatePayment = async (input) => {
  input.id = input.articleAccessOrderPaymentId;
  const dbUpdateCommand = new DbUpdatePaymentCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdatePayment;
