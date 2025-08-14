const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { hexaLogger } = require("common");
const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");

const getArticleAccessOrderPaymentByOrderId = async (orderId) => {
  try {
    const articleAccessOrderPayment = await ArticleAccessOrderPayment.findOne({
      where: {
        orderId: orderId,
        isActive: true,
      },
    });

    if (!articleAccessOrderPayment) {
      return null;
    }
    return articleAccessOrderPayment.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentByOrderId",
      err,
    );
  }
};

module.exports = getArticleAccessOrderPaymentByOrderId;
