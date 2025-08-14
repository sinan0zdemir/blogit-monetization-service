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

const getPaymentMethodAggById = async (paymentMethodId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const paymentMethod = Array.isArray(paymentMethodId)
      ? await PaymentMethod.findAll({
          where: {
            id: { [Op.in]: paymentMethodId },
            isActive: true,
          },
          include: includes,
        })
      : await PaymentMethod.findOne({
          where: {
            id: paymentMethodId,
            isActive: true,
          },
          include: includes,
        });

    if (!paymentMethod) {
      return null;
    }

    const paymentMethodData =
      Array.isArray(paymentMethodId) && paymentMethodId.length > 0
        ? paymentMethod.map((item) => item.getData())
        : paymentMethod.getData();
    await PaymentMethod.getCqrsJoins(paymentMethodData);
    return paymentMethodData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentMethodAggById",
      err,
    );
  }
};

module.exports = getPaymentMethodAggById;
