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

const getArticleAccessOrderAggById = async (articleAccessOrderId) => {
  try {
    const forWhereClause = false;
    const includes = [];

    const articleAccessOrder = Array.isArray(articleAccessOrderId)
      ? await ArticleAccessOrder.findAll({
          where: {
            id: { [Op.in]: articleAccessOrderId },
            isActive: true,
          },
          include: includes,
        })
      : await ArticleAccessOrder.findOne({
          where: {
            id: articleAccessOrderId,
            isActive: true,
          },
          include: includes,
        });

    if (!articleAccessOrder) {
      return null;
    }

    const articleAccessOrderData =
      Array.isArray(articleAccessOrderId) && articleAccessOrderId.length > 0
        ? articleAccessOrder.map((item) => item.getData())
        : articleAccessOrder.getData();
    await ArticleAccessOrder.getCqrsJoins(articleAccessOrderData);
    return articleAccessOrderData;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderAggById",
      err,
    );
  }
};

module.exports = getArticleAccessOrderAggById;
