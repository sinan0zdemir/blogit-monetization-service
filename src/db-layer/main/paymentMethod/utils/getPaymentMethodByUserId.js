const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");
const { PaymentMethod } = require("models");
const { Op } = require("sequelize");

const getPaymentMethodByUserId = async (userId) => {
  try {
    const paymentMethod = await PaymentMethod.findOne({
      where: {
        userId: userId,
        isActive: true,
      },
    });

    if (!paymentMethod) {
      return null;
    }
    return paymentMethod.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentMethodByUserId",
      err,
    );
  }
};

module.exports = getPaymentMethodByUserId;
