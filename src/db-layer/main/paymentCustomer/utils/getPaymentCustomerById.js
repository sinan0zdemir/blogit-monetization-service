const { HttpServerError } = require("common");

let { PaymentCustomer } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getPaymentCustomerById = async (paymentCustomerId) => {
  try {
    const paymentCustomer = Array.isArray(paymentCustomerId)
      ? await PaymentCustomer.findAll({
          where: {
            id: { [Op.in]: paymentCustomerId },
            isActive: true,
          },
        })
      : await PaymentCustomer.findOne({
          where: {
            id: paymentCustomerId,
            isActive: true,
          },
        });

    if (!paymentCustomer) {
      return null;
    }
    return Array.isArray(paymentCustomerId)
      ? paymentCustomer.map((item) => item.getData())
      : paymentCustomer.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentCustomerById",
      err,
    );
  }
};

module.exports = getPaymentCustomerById;
