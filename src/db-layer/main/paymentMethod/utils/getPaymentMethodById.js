const { HttpServerError } = require("common");

let { PaymentMethod } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getPaymentMethodById = async (paymentMethodId) => {
  try {
    const paymentMethod = Array.isArray(paymentMethodId)
      ? await PaymentMethod.findAll({
          where: {
            id: { [Op.in]: paymentMethodId },
            isActive: true,
          },
        })
      : await PaymentMethod.findOne({
          where: {
            id: paymentMethodId,
            isActive: true,
          },
        });

    if (!paymentMethod) {
      return null;
    }
    return Array.isArray(paymentMethodId)
      ? paymentMethod.map((item) => item.getData())
      : paymentMethod.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentMethodById",
      err,
    );
  }
};

module.exports = getPaymentMethodById;
