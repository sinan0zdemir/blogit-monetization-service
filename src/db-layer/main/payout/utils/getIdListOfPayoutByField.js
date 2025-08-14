const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { Payout } = require("models");
const { Op } = require("sequelize");

const getIdListOfPayoutByField = async (fieldName, fieldValue, isArray) => {
  try {
    let isValidField = false;

    const payoutProperties = [
      "id",
      "beneficiaryType",
      "beneficiaryId",
      "amount",
      "currency",
      "scheduledAt",
      "stripePayoutId",
      "status",
    ];

    isValidField = payoutProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof Payout[fieldName];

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

    let payoutIdList = await Payout.findAll(options);

    if (!payoutIdList || payoutIdList.length === 0) {
      throw new NotFoundError(`Payout with the specified criteria not found`);
    }

    payoutIdList = payoutIdList.map((item) => item.id);
    return payoutIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingPayoutIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfPayoutByField;
