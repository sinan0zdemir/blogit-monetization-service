const { HttpServerError } = require("common");

let { ArticleAccessOrderPayment } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getArticleAccessOrderPaymentById = async (
  articleAccessOrderPaymentId,
) => {
  try {
    const articleAccessOrderPayment = Array.isArray(articleAccessOrderPaymentId)
      ? await ArticleAccessOrderPayment.findAll({
          where: {
            id: { [Op.in]: articleAccessOrderPaymentId },
            isActive: true,
          },
        })
      : await ArticleAccessOrderPayment.findOne({
          where: {
            id: articleAccessOrderPaymentId,
            isActive: true,
          },
        });

    if (!articleAccessOrderPayment) {
      return null;
    }
    return Array.isArray(articleAccessOrderPaymentId)
      ? articleAccessOrderPayment.map((item) => item.getData())
      : articleAccessOrderPayment.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentById",
      err,
    );
  }
};

module.exports = getArticleAccessOrderPaymentById;
