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

const { DBCreateSequelizeCommand } = require("dbCommand");

const { EarningQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getEarningById = require("./utils/getEarningById");

class DbCreateEarningCommand extends DBCreateSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateEarning";
    this.objectName = "earning";
    this.serviceLabel = "blogit-monetization-service";
    this.dbEvent = "blogit-monetization-service-dbevent-earning-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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
    const dbData = await getEarningById(this.dbData.id);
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

    let earning = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        articleAccessOrderId: this.dataClause.articleAccessOrderId,
        beneficiaryType: this.dataClause.beneficiaryType,
        beneficiaryId: this.dataClause.beneficiaryId,
      };

      earning = earning || (await Earning.findOne({ where: whereClause }));

      if (earning) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" +
            "articleAccessOrderId-beneficiaryType-beneficiaryId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        earning = earning || (await Earning.findByPk(this.dataClause.id));
        if (earning) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await earning.update(this.dataClause);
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
        "Error in checking unique index when creating Earning",
        eDetail,
      );
    }

    if (!updated && !exists) {
      earning = await Earning.create(this.dataClause);
    }

    this.dbData = earning.getData();
    this.input.earning = this.dbData;
    await this.create_childs();
  }
}

const dbCreateEarning = async (input) => {
  const dbCreateCommand = new DbCreateEarningCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateEarning;
