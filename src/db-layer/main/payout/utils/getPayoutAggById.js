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

const getPayoutAggById = async (payoutId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const payout = Array.isArray(payoutId)
      ? await Payout.findAll({
          where: {
            id: { [Op.in]: payoutId },
            isActive: true,
          },
          include: includes,
        })
      : await Payout.findOne({
          where: {
            id: payoutId,
            isActive: true,
          },
          include: includes,
        });

    if (!payout) {
      return null;
    }

    const payoutData =
      Array.isArray(payoutId) && payoutId.length > 0
        ? payout.map((item) => item.getData())
        : payout.getData();
    await Payout.getCqrsJoins(payoutData);
    return payoutData;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingPayoutAggById", err);
  }
};

module.exports = getPayoutAggById;
