const { HttpServerError } = require("common");

const { ArticleAccessOrderPayment } = require("models");
const { Op } = require("sequelize");

const updateArticleAccessOrderPaymentByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await ArticleAccessOrderPayment.update(
      dataClause,
      options,
    );
    const articleAccessOrderPaymentIdList = rows.map((item) => item.id);
    return articleAccessOrderPaymentIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingArticleAccessOrderPaymentByIdList",
      err,
    );
  }
};

module.exports = updateArticleAccessOrderPaymentByIdList;
