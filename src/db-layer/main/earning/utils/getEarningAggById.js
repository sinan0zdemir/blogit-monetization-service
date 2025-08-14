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

const getEarningAggById = async (earningId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const earning = Array.isArray(earningId)
      ? await Earning.findAll({
          where: {
            id: { [Op.in]: earningId },
            isActive: true,
          },
          include: includes,
        })
      : await Earning.findOne({
          where: {
            id: earningId,
            isActive: true,
          },
          include: includes,
        });

    if (!earning) {
      return null;
    }

    const earningData =
      Array.isArray(earningId) && earningId.length > 0
        ? earning.map((item) => item.getData())
        : earning.getData();
    await Earning.getCqrsJoins(earningData);
    return earningData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingEarningAggById",
      err,
    );
  }
};

module.exports = getEarningAggById;
