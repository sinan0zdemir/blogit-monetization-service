const { HttpServerError } = require("common");

const { Earning } = require("models");
const { Op } = require("sequelize");

const updateEarningByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await Earning.update(dataClause, options);
    const earningIdList = rows.map((item) => item.id);
    return earningIdList;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenUpdatingEarningByIdList", err);
  }
};

module.exports = updateEarningByIdList;
