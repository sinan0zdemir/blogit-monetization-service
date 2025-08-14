const { HttpServerError } = require("common");

const { MonetizationLedger } = require("models");
const { Op } = require("sequelize");

const updateMonetizationLedgerByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await MonetizationLedger.update(dataClause, options);
    const monetizationLedgerIdList = rows.map((item) => item.id);
    return monetizationLedgerIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingMonetizationLedgerByIdList",
      err,
    );
  }
};

module.exports = updateMonetizationLedgerByIdList;
