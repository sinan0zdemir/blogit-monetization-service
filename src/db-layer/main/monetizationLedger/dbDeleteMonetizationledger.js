const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { MonetizationLedger } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const {
  MonetizationLedgerQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteSequelizeCommand } = require("dbCommand");

class DbDeleteMonetizationledgerCommand extends DBSoftDeleteSequelizeCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, MonetizationLedger, instanceMode);
    this.commandName = "dbDeleteMonetizationledger";
    this.nullResult = false;
    this.objectName = "monetizationLedger";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-monetizationledger-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  //should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteMonetizationledger = async (input) => {
  input.id = input.monetizationLedgerId;
  const dbDeleteCommand = new DbDeleteMonetizationledgerCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteMonetizationledger;
