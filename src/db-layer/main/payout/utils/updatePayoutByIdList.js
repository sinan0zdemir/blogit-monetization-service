const { HttpServerError } = require("common");

const { Payout } = require("models");
const { Op } = require("sequelize");

const updatePayoutByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await Payout.update(dataClause, options);
    const payoutIdList = rows.map((item) => item.id);
    return payoutIdList;
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenUpdatingPayoutByIdList", err);
  }
};

module.exports = updatePayoutByIdList;
