const { DBGetListSequelizeCommand } = require("dbCommand");
const { sequelize, hexaLogger } = require("common");
const { Op } = require("sequelize");
const {
  ArticleAccessOrder,
  Earning,
  Payout,
  MonetizationLedger,
  ArticleAccessOrderPayment,
  PaymentCustomer,
  PaymentMethod,
} = require("models");

class DbListEarningsCommand extends DBGetListSequelizeCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbListEarnings";
    this.emptyResult = true;
    this.objectName = "earnings";
    this.serviceLabel = "blogit-monetization-service";
    this.input.pagination = null;
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  // should i add this here?

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    for (const earning of this.dbData.items) {
      // tarnspose dbData item
    }
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }

  async getCqrsJoins(item) {
    if (Earning.getCqrsJoins) {
      await Earning.getCqrsJoins(item);
    }
  }

  async executeQuery() {
    const input = this.input;
    let options = { where: this.whereClause };
    if (input.sortBy) options.order = input.sortBy ?? [["id", "ASC"]];

    options.include = this.buildIncludes();
    if (options.include && options.include.length == 0) options.include = null;

    if (!input.getJoins) {
      options.include = null;
    }

    let earnings = null;

    const selectList = this.getSelectList();
    if (selectList && selectList.length) {
      options.attributes = selectList;
    }

    earnings = await Earning.findAll(options);

    return earnings;
  }
}

const dbListEarnings = (input) => {
  const dbGetListCommand = new DbListEarningsCommand(input);
  return dbGetListCommand.execute();
};

module.exports = dbListEarnings;
