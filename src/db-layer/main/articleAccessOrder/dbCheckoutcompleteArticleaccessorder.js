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
  ArticleAccessOrderQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getArticleAccessOrderById = require("./utils/getArticleAccessOrderById");

//not
//should i ask this here? is &&false intentionally added?

class DbCheckoutcompleteArticleaccessorderCommand extends DBUpdateSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, ArticleAccessOrder, instanceMode);
    this.isBulk = false;
    this.commandName = "dbCheckoutcompleteArticleaccessorder";
    this.nullResult = false;
    this.objectName = "articleAccessOrder";
    this.serviceLabel = "blogit-monetization-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorder-updated";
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
    this.queryCacheInvalidator = new ArticleAccessOrderQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "articleAccessOrder",
      this.session,
      this.requestId,
    );
    const dbData = await getArticleAccessOrderById(this.dbData.id);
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

const dbCheckoutcompleteArticleaccessorder = async (input) => {
  input.id = input.articleAccessOrderId;
  const dbUpdateCommand = new DbCheckoutcompleteArticleaccessorderCommand(
    input,
  );
  return await dbUpdateCommand.execute();
};

module.exports = dbCheckoutcompleteArticleaccessorder;
