const { HttpServerError, NotFoundError } = require("common");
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
const { Op } = require("sequelize");

const getMonetizationLedgerAggById = async (monetizationLedgerId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const monetizationLedger = Array.isArray(monetizationLedgerId)
      ? await MonetizationLedger.findAll({
          where: {
            id: { [Op.in]: monetizationLedgerId },
            isActive: true,
          },
          include: includes,
        })
      : await MonetizationLedger.findOne({
          where: {
            id: monetizationLedgerId,
            isActive: true,
          },
          include: includes,
        });

    if (!monetizationLedger) {
      return null;
    }

    const monetizationLedgerData =
      Array.isArray(monetizationLedgerId) && monetizationLedgerId.length > 0
        ? monetizationLedger.map((item) => item.getData())
        : monetizationLedger.getData();
    await MonetizationLedger.getCqrsJoins(monetizationLedgerData);
    return monetizationLedgerData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingMonetizationLedgerAggById",
      err,
    );
  }
};

module.exports = getMonetizationLedgerAggById;
