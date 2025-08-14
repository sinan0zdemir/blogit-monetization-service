const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");
const { PaymentCustomer } = require("models");
const { Op } = require("sequelize");

const getPaymentCustomerByUserId = async (userId) => {
  try {
    const paymentCustomer = await PaymentCustomer.findOne({
      where: {
        userId: userId,
        isActive: true,
      },
    });

    if (!paymentCustomer) {
      return null;
    }
    return paymentCustomer.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentCustomerByUserId",
      err,
    );
  }
};

module.exports = getPaymentCustomerByUserId;
