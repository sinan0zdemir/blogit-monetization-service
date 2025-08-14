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

class DbGetPaymentbypaymentidCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, ArticleAccessOrderPayment);
    this.commandName = "dbGetPaymentbypaymentid";
    this.nullResult = false;
    this.objectName = "articleAccessOrderPayment";
    this.serviceLabel = "blogit-monetization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (ArticleAccessOrderPayment.getCqrsJoins)
      await ArticleAccessOrderPayment.getCqrsJoins(data);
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

const dbGetPaymentbypaymentid = (input) => {
  input.id = input.articleAccessOrderPaymentId;
  const dbGetCommand = new DbGetPaymentbypaymentidCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetPaymentbypaymentid;
