const { HttpServerError, BadRequestError } = require("common");

const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getArticleAccessOrderPaymentByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const articleAccessOrderPayment = await ArticleAccessOrderPayment.findOne({
      where: { ...query, isActive: true },
    });

    if (!articleAccessOrderPayment) return null;
    return articleAccessOrderPayment.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentByQuery",
      err,
    );
  }
};

module.exports = getArticleAccessOrderPaymentByQuery;
