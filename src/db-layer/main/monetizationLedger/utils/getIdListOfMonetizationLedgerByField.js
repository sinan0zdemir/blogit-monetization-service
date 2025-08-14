const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { MonetizationLedger } = require("models");
const { Op } = require("sequelize");

const getIdListOfMonetizationLedgerByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const monetizationLedgerProperties = [
      "id",
      "eventType",
      "mainObjectType",
      "mainObjectId",
      "userId",
      "amount",
      "currency",
      "description",
      "stripeEventId",
    ];

    isValidField = monetizationLedgerProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof MonetizationLedger[fieldName];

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

    let monetizationLedgerIdList = await MonetizationLedger.findAll(options);

    if (!monetizationLedgerIdList || monetizationLedgerIdList.length === 0) {
      throw new NotFoundError(
        `MonetizationLedger with the specified criteria not found`,
      );
    }

    monetizationLedgerIdList = monetizationLedgerIdList.map((item) => item.id);
    return monetizationLedgerIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingMonetizationLedgerIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfMonetizationLedgerByField;
