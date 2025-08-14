const { HttpServerError } = require("common");

let { ArticleAccessOrder } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getArticleAccessOrderById = async (articleAccessOrderId) => {
  try {
    const articleAccessOrder = Array.isArray(articleAccessOrderId)
      ? await ArticleAccessOrder.findAll({
          where: {
            id: { [Op.in]: articleAccessOrderId },
            isActive: true,
          },
        })
      : await ArticleAccessOrder.findOne({
          where: {
            id: articleAccessOrderId,
            isActive: true,
          },
        });

    if (!articleAccessOrder) {
      return null;
    }
    return Array.isArray(articleAccessOrderId)
      ? articleAccessOrder.map((item) => item.getData())
      : articleAccessOrder.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderById",
      err,
    );
  }
};

module.exports = getArticleAccessOrderById;
