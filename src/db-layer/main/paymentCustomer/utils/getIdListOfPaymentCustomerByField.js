const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { PaymentCustomer } = require("models");
const { Op } = require("sequelize");

const getIdListOfPaymentCustomerByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const paymentCustomerProperties = [
      "id",
      "userId",
      "customerId",
      "platform",
    ];

    isValidField = paymentCustomerProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof PaymentCustomer[fieldName];

    if (typeof fieldValue !== expectedType) {
      throw new BadRequestError(
        `Invalid field value type for ${fieldName}. Expected ${expectedType}.`,
      );
    }

    const options = {
      where: isArray
        ? { [fieldName]: { [Op.contains]: [fieldValue] }, isActive: true }
        : { [fieldName]: fieldValue, isActive: true },
      attributes: ["id"],
    };

    let paymentCustomerIdList = await PaymentCustomer.findAll(options);

    if (!paymentCustomerIdList || paymentCustomerIdList.length === 0) {
      throw new NotFoundError(
        `PaymentCustomer with the specified criteria not found`,
      );
    }

    paymentCustomerIdList = paymentCustomerIdList.map((item) => item.id);
    return paymentCustomerIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentCustomerIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfPaymentCustomerByField;
