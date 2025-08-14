const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  ArticleAccessOrderQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getArticleAccessOrderById = require("./utils/getArticleAccessOrderById");

class DbCreateArticleaccessorderCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateArticleaccessorder";
    this.objectName = "articleAccessOrder";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorder-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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

  // should i add hooksDbLayer here?

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let articleAccessOrder = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        userId: this.dataClause.userId,
        articleId: this.dataClause.articleId,
      };

      articleAccessOrder =
        articleAccessOrder ||
        (await ArticleAccessOrder.findOne({ where: whereClause }));

      if (articleAccessOrder) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "userId-articleId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        articleAccessOrder =
          articleAccessOrder ||
          (await ArticleAccessOrder.findByPk(this.dataClause.id));
        if (articleAccessOrder) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await articleAccessOrder.update(this.dataClause);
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
        "Error in checking unique index when creating ArticleAccessOrder",
        eDetail,
      );
    }

    if (!updated && !exists) {
      articleAccessOrder = await ArticleAccessOrder.create(this.dataClause);
    }

    this.dbData = articleAccessOrder.getData();
    this.input.articleAccessOrder = this.dbData;
    await this.create_childs();
  }
}

const dbCreateArticleaccessorder = async (input) => {
  const dbCreateCommand = new DbCreateArticleaccessorderCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateArticleaccessorder;
