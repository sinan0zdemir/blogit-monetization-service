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

class DbGetArticleaccessorderCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, ArticleAccessOrder);
    this.commandName = "dbGetArticleaccessorder";
    this.nullResult = false;
    this.objectName = "articleAccessOrder";
    this.serviceLabel = "blogit-monetization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (ArticleAccessOrder.getCqrsJoins)
      await ArticleAccessOrder.getCqrsJoins(data);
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

const dbGetArticleaccessorder = (input) => {
  input.id = input.articleAccessOrderId;
  const dbGetCommand = new DbGetArticleaccessorderCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetArticleaccessorder;
