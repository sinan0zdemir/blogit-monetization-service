const { HttpServerError, BadRequestError } = require("common");

const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getArticleAccessOrderByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const articleAccessOrder = await ArticleAccessOrder.findOne({
      where: { ...query, isActive: true },
    });

    if (!articleAccessOrder) return null;
    return articleAccessOrder.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderByQuery",
      err,
    );
  }
};

module.exports = getArticleAccessOrderByQuery;
