const { HttpServerError, NotFoundError } = require("common");
const { hexaLogger } = require("common");

const {
  ArticleAccessOrder,
  Earning,
  Payout,
  MonetizationLedger,
  ArticleAccessOrderPayment,
  PaymentCustomer,
  PaymentMethod,
} = require("models");
const { Op } = require("sequelize");

const getArticleAccessOrderPaymentAggById = async (
  articleAccessOrderPaymentId,
) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const articleAccessOrderPayment = Array.isArray(articleAccessOrderPaymentId)
      ? await ArticleAccessOrderPayment.findAll({
          where: {
            id: { [Op.in]: articleAccessOrderPaymentId },
            isActive: true,
          },
          include: includes,
        })
      : await ArticleAccessOrderPayment.findOne({
          where: {
            id: articleAccessOrderPaymentId,
            isActive: true,
          },
          include: includes,
        });

    if (!articleAccessOrderPayment) {
      return null;
    }

    const articleAccessOrderPaymentData =
      Array.isArray(articleAccessOrderPaymentId) &&
      articleAccessOrderPaymentId.length > 0
        ? articleAccessOrderPayment.map((item) => item.getData())
        : articleAccessOrderPayment.getData();
    await ArticleAccessOrderPayment.getCqrsJoins(articleAccessOrderPaymentData);
    return articleAccessOrderPaymentData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentAggById",
      err,
    );
  }
};

module.exports = getArticleAccessOrderPaymentAggById;
