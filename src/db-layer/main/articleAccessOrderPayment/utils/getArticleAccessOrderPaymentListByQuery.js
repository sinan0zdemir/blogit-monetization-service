const { HttpServerError, BadRequestError } = require("common");

const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getArticleAccessOrderPaymentListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const articleAccessOrderPayment = await ArticleAccessOrderPayment.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!articleAccessOrderPayment || articleAccessOrderPayment.length === 0)
      return [];

    //      if (!articleAccessOrderPayment || articleAccessOrderPayment.length === 0) {
    //      throw new NotFoundError(
    //      `ArticleAccessOrderPayment with the specified criteria not found`
    //  );
    //}

    return articleAccessOrderPayment.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentListByQuery",
      err,
    );
  }
};

module.exports = getArticleAccessOrderPaymentListByQuery;
