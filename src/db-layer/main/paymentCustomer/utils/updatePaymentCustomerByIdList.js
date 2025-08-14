const { HttpServerError } = require("common");

const { PaymentCustomer } = require("models");
const { Op } = require("sequelize");

const updatePaymentCustomerByIdList = async (idList, dataClause) => {
  try {
    let rowsCount = null;
    let rows = null;

    const options = {
      where: { id: { [Op.in]: idList }, isActive: true },
      returning: true,
    };

    [rowsCount, rows] = await PaymentCustomer.update(dataClause, options);
    const paymentCustomerIdList = rows.map((item) => item.id);
    return paymentCustomerIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingPaymentCustomerByIdList",
      err,
    );
  }
};

module.exports = updatePaymentCustomerByIdList;
