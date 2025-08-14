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

class DbGetCustomerbyuseridCommand extends DBGetSequelizeCommand {
  constructor(input) {
    super(input, PaymentCustomer);
    this.commandName = "dbGetCustomerbyuserid";
    this.nullResult = false;
    this.objectName = "paymentCustomer";
    this.serviceLabel = "blogit-monetization-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (PaymentCustomer.getCqrsJoins) await PaymentCustomer.getCqrsJoins(data);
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

const dbGetCustomerbyuserid = (input) => {
  input.id = input.paymentCustomerId;
  const dbGetCommand = new DbGetCustomerbyuseridCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetCustomerbyuserid;
