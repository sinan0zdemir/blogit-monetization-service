const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { PaymentMethod } = require("models");
const { Op } = require("sequelize");

const getIdListOfPaymentMethodByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const paymentMethodProperties = [
      "id",
      "paymentMethodId",
      "userId",
      "customerId",
      "cardHolderName",
      "cardHolderZip",
      "platform",
      "cardInfo",
    ];

    isValidField = paymentMethodProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof PaymentMethod[fieldName];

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

    let paymentMethodIdList = await PaymentMethod.findAll(options);

    if (!paymentMethodIdList || paymentMethodIdList.length === 0) {
      throw new NotFoundError(
        `PaymentMethod with the specified criteria not found`,
      );
    }

    paymentMethodIdList = paymentMethodIdList.map((item) => item.id);
    return paymentMethodIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPaymentMethodIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfPaymentMethodByField;
