const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { Earning } = require("models");
const { Op } = require("sequelize");

const getIdListOfEarningByField = async (fieldName, fieldValue, isArray) => {
  try {
    let isValidField = false;

    const earningProperties = [
      "id",
      "articleAccessOrderId",
      "beneficiaryType",
      "beneficiaryId",
      "amount",
      "currency",
      "payoutId",
    ];

    isValidField = earningProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof Earning[fieldName];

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

    let earningIdList = await Earning.findAll(options);

    if (!earningIdList || earningIdList.length === 0) {
      throw new NotFoundError(`Earning with the specified criteria not found`);
    }

    earningIdList = earningIdList.map((item) => item.id);
    return earningIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingEarningIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfEarningByField;
