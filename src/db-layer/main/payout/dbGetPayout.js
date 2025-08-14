const { sequelize } = require("common");
const { Op } = require("sequelize");
const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");

const {
  ArticleAccessOrder,
  Earning,
  Payout,
  MonetizationLedger,
  ArticleAccessOrderPayment,
  PaymentCustomer,
  PaymentMethod,
} = require("models");

const { DBGetSequelizeCommand } = require("dbCommand");

class DbGetPayoutCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, Payout);
    this.commandName = "dbGetPayout";
    this.nullResult = false;
    this.objectName = "payout";
    this.serviceLabel = "blogit-monetization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (Payout.getCqrsJoins) await Payout.getCqrsJoins(data);
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
  }

  async transposeResult() {
    // transpose dbData
  }

  buildIncludes(forWhereClause) {
    if (!this.input.getJoins) forWhereClause = true;
    const includes = [];
    return includes;
  }
}

const dbGetPayout = (input) => {
  input.id = input.payoutId;
  const dbGetCommand = new DbGetPayoutCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetPayout;
