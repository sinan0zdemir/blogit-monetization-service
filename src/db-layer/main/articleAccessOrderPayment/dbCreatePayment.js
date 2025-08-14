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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  ArticleAccessOrderPaymentQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getArticleAccessOrderPaymentById = require("./utils/getArticleAccessOrderPaymentById");

class DbCreatePaymentCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreatePayment";
    this.objectName = "articleAccessOrderPayment";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorderpayment-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let articleAccessOrderPayment = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      if (!updated && this.dataClause.id && !exists) {
        articleAccessOrderPayment =
          articleAccessOrderPayment ||
          (await ArticleAccessOrderPayment.findByPk(this.dataClause.id));
        if (articleAccessOrderPayment) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await articleAccessOrderPayment.update(this.dataClause);
          updated = true;
        }
      }
    } catch (error) {
      const eDetail = {
        whereClause: this.normalizeSequalizeOps(whereClause),
        dataClause: this.dataClause,
        errorStack: error.stack,
        checkoutResult: this.input.checkoutResult,
      };
      throw new HttpServerError(
        "Error in checking unique index when creating ArticleAccessOrderPayment",
        eDetail,
      );
    }

    if (!updated && !exists) {
      articleAccessOrderPayment = await ArticleAccessOrderPayment.create(
        this.dataClause,
      );
    }

    this.dbData = articleAccessOrderPayment.getData();
    this.input.articleAccessOrderPayment = this.dbData;
    await this.create_childs();
  }
}

const dbCreatePayment = async (input) => {
  const dbCreateCommand = new DbCreatePaymentCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreatePayment;
