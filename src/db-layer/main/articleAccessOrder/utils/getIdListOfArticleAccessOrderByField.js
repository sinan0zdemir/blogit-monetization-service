const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");

const getIdListOfArticleAccessOrderByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const articleAccessOrderProperties = [
      "id",
      "userId",
      "articleId",
      "price",
      "currency",
      "status",
      "statusUpdateDate",
    ];

    isValidField = articleAccessOrderProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof ArticleAccessOrder[fieldName];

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

    let articleAccessOrderIdList = await ArticleAccessOrder.findAll(options);

    if (!articleAccessOrderIdList || articleAccessOrderIdList.length === 0) {
      throw new NotFoundError(
        `ArticleAccessOrder with the specified criteria not found`,
      );
    }

    articleAccessOrderIdList = articleAccessOrderIdList.map((item) => item.id);
    return articleAccessOrderIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfArticleAccessOrderByField;
