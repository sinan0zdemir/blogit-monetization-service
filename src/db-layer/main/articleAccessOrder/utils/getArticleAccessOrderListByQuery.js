const { HttpServerError, BadRequestError } = require("common");

const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getArticleAccessOrderListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const articleAccessOrder = await ArticleAccessOrder.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!articleAccessOrder || articleAccessOrder.length === 0) return [];

    //      if (!articleAccessOrder || articleAccessOrder.length === 0) {
    //      throw new NotFoundError(
    //      `ArticleAccessOrder with the specified criteria not found`
    //  );
    //}

    return articleAccessOrder.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderListByQuery",
      err,
    );
  }
};

module.exports = getArticleAccessOrderListByQuery;
