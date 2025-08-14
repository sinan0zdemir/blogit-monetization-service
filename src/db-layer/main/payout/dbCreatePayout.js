const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Payout } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const { DBCreateSequelizeCommand } = require("dbCommand");

const { PayoutQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getPayoutById = require("./utils/getPayoutById");

class DbCreatePayoutCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreatePayout";
    this.objectName = "payout";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent = "blogit-monetization-service-dbevent-payout-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new PayoutQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "payout",
      this.session,
      this.requestId,
    );
    const dbData = await getPayoutById(this.dbData.id);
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

    let payout = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        beneficiaryType: this.dataClause.beneficiaryType,
        beneficiaryId: this.dataClause.beneficiaryId,
        scheduledAt: this.dataClause.scheduledAt,
      };

      payout = payout || (await Payout.findOne({ where: whereClause }));

      if (payout) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" +
            "beneficiaryType-beneficiaryId-scheduledAt",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        payout = payout || (await Payout.findByPk(this.dataClause.id));
        if (payout) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await payout.update(this.dataClause);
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
        "Error in checking unique index when creating Payout",
        eDetail,
      );
    }

    if (!updated && !exists) {
      payout = await Payout.create(this.dataClause);
    }

    this.dbData = payout.getData();
    this.input.payout = this.dbData;
    await this.create_childs();
  }
}

const dbCreatePayout = async (input) => {
  const dbCreateCommand = new DbCreatePayoutCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreatePayout;
