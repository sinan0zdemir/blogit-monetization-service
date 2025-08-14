const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Earning } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { EarningQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteEarningCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, Earning, instanceMode);
    this.commandName = "dbDeleteEarning";
    this.nullResult = false;
    this.objectName = "earning";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent = "blogit-monetization-service-dbevent-earning-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteEarning = async (input) => {
  input.id = input.earningId;
  const dbDeleteCommand = new DbDeleteEarningCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteEarning;
