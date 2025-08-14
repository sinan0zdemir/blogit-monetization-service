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

const {
  getIdListOfEarningByField,
  updateEarningById,
  deleteEarningById,
} = require("../earning");

const {
  ArticleAccessOrderQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteArticleaccessorderCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, ArticleAccessOrder, instanceMode);
    this.commandName = "dbDeleteArticleaccessorder";
    this.nullResult = false;
    this.objectName = "articleAccessOrder";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-articleaccessorder-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }

  async syncJoins() {
    const promises = [];
    const dataId = this.dbData.id;
    // relationTargetKey should be used instead of id
    try {
      // delete refrring objects

      // update referring objects

      // delete childs
      const idList_Earning_articleAccessOrderId_articleAccessOrder =
        await getIdListOfEarningByField(
          "articleAccessOrderId",
          this.dbData.id,
          false,
        );
      for (const itemId of idList_Earning_articleAccessOrderId_articleAccessOrder) {
        promises.push(deleteEarningById(itemId));
      }

      // update childs

      // delete & update parents ???

      // delete and update referred parents

      const results = await Promise.allSettled(promises);
      for (const result of results) {
        if (result instanceof Error) {
          console.log(
            "Single Error when synching delete of ArticleAccessOrder on joined and parent objects:",
            dataId,
            result,
          );
          hexaLogger.insertError(
            "SyncJoinError",
            { function: "syncJoins", dataId: dataId },
            "->syncJoins",
            result,
          );
        }
      }
    } catch (err) {
      console.log(
        "Total Error when synching delete of ArticleAccessOrder on joined and parent objects:",
        dataId,
        err,
      );
      hexaLogger.insertError(
        "SyncJoinsTotalError",
        { function: "syncJoins", dataId: dataId },
        "->syncJoins",
        err,
      );
    }
  }
}

const dbDeleteArticleaccessorder = async (input) => {
  input.id = input.articleAccessOrderId;
  const dbDeleteCommand = new DbDeleteArticleaccessorderCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteArticleaccessorder;
