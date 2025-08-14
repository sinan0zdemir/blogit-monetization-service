const { HttpServerError } = require("common");

const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");

const updateArticleAccessOrderByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await ArticleAccessOrder.update(dataClause, options);
    const articleAccessOrderIdList = rows.map((item) => item.id);
    return articleAccessOrderIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingArticleAccessOrderByIdList",
      err,
    );
  }
};

module.exports = updateArticleAccessOrderByIdList;
