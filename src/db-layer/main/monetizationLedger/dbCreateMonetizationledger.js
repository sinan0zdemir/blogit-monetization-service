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

const { DBCreateSequelizeCommand } = require("dbCommand");

const {
  MonetizationLedgerQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getMonetizationLedgerById = require("./utils/getMonetizationLedgerById");

class DbCreateMonetizationledgerCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateMonetizationledger";
    this.objectName = "monetizationLedger";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent =
      "blogit-monetization-service-dbevent-monetizationledger-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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
    const dbData = await getMonetizationLedgerById(this.dbData.id);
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

    let monetizationLedger = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      if (!updated && this.dataClause.id && !exists) {
        monetizationLedger =
          monetizationLedger ||
          (await MonetizationLedger.findByPk(this.dataClause.id));
        if (monetizationLedger) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await monetizationLedger.update(this.dataClause);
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
        "Error in checking unique index when creating MonetizationLedger",
        eDetail,
      );
    }

    if (!updated && !exists) {
      monetizationLedger = await MonetizationLedger.create(this.dataClause);
    }

    this.dbData = monetizationLedger.getData();
    this.input.monetizationLedger = this.dbData;
    await this.create_childs();
  }
}

const dbCreateMonetizationledger = async (input) => {
  const dbCreateCommand = new DbCreateMonetizationledgerCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateMonetizationledger;
