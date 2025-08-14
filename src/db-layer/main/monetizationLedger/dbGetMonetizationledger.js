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

class DbGetMonetizationledgerCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, MonetizationLedger);
    this.commandName = "dbGetMonetizationledger";
    this.nullResult = false;
    this.objectName = "monetizationLedger";
    this.serviceLabel = "blogit-monetization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (MonetizationLedger.getCqrsJoins)
      await MonetizationLedger.getCqrsJoins(data);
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

const dbGetMonetizationledger = (input) => {
  input.id = input.monetizationLedgerId;
  const dbGetCommand = new DbGetMonetizationledgerCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetMonetizationledger;
