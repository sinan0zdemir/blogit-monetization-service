const { HttpServerError } = require("common");

const { PaymentMethod } = require("models");
const { Op } = require("sequelize");

const updatePaymentMethodByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await PaymentMethod.update(dataClause, options);
    const paymentMethodIdList = rows.map((item) => item.id);
    return paymentMethodIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingPaymentMethodByIdList",
      err,
    );
  }
};

module.exports = updatePaymentMethodByIdList;
