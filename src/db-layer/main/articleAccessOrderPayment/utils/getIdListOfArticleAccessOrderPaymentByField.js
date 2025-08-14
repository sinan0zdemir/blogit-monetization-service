const { HttpServerError, NotFoundError, BadRequestError } = require("common");

const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");

const getIdListOfArticleAccessOrderPaymentByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    let isValidField = false;

    const articleAccessOrderPaymentProperties = [
      "id",
      "ownerId",
      "orderId",
      "paymentId",
      "paymentStatus",
      "statusLiteral",
      "redirectUrl",
    ];

    isValidField = articleAccessOrderPaymentProperties.includes(fieldName);

    if (!isValidField) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    const expectedType = typeof ArticleAccessOrderPayment[fieldName];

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

    let articleAccessOrderPaymentIdList =
      await ArticleAccessOrderPayment.findAll(options);

    if (
      !articleAccessOrderPaymentIdList ||
      articleAccessOrderPaymentIdList.length === 0
    ) {
      throw new NotFoundError(
        `ArticleAccessOrderPayment with the specified criteria not found`,
      );
    }

    articleAccessOrderPaymentIdList = articleAccessOrderPaymentIdList.map(
      (item) => item.id,
    );
    return articleAccessOrderPaymentIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfArticleAccessOrderPaymentByField;
