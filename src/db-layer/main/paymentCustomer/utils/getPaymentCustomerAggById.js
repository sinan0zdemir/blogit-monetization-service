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

const getPaymentCustomerAggById = async (paymentCustomerId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const paymentCustomer = Array.isArray(paymentCustomerId)
      ? await PaymentCustomer.findAll({
          where: {
            id: { [Op.in]: paymentCustomerId },
            isActive: true,
          },
          include: includes,
        })
      : await PaymentCustomer.findOne({
          where: {
            id: paymentCustomerId,
            isActive: true,
          },
          include: includes,
        });

    if (!paymentCustomer) {
      return null;
    }

    const paymentCustomerData =
      Array.isArray(paymentCustomerId) && paymentCustomerId.length > 0
        ? paymentCustomer.map((item) => item.getData())
        : paymentCustomer.getData();
    await PaymentCustomer.getCqrsJoins(paymentCustomerData);
    return paymentCustomerData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentCustomerAggById",
      err,
    );
  }
};

module.exports = getPaymentCustomerAggById;
