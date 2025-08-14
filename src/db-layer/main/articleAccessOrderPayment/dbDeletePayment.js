const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  ArticleAccessOrderPaymentQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeletePaymentCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, ArticleAccessOrderPayment, instanceMode);
    this.commandName = "dbDeletePayment";
    this.nullResult = false;
    this.objectName = "articleAccessOrderPayment";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorderpayment-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeletePayment = async (input) => {
  input.id = input.articleAccessOrderPaymentId;
  const dbDeleteCommand = new DbDeletePaymentCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeletePayment;
