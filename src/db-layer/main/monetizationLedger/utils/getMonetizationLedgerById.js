const { HttpServerError } = require("common");

let { MonetizationLedger } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getMonetizationLedgerById = async (monetizationLedgerId) => {
  try {
    const monetizationLedger = Array.isArray(monetizationLedgerId)
      ? await MonetizationLedger.findAll({
          where: {
            id: { [Op.in]: monetizationLedgerId },
            isActive: true,
          },
        })
      : await MonetizationLedger.findOne({
          where: {
            id: monetizationLedgerId,
            isActive: true,
          },
        });

    if (!monetizationLedger) {
      return null;
    }
    return Array.isArray(monetizationLedgerId)
      ? monetizationLedger.map((item) => item.getData())
      : monetizationLedger.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingMonetizationLedgerById",
      err,
    );
  }
};

module.exports = getMonetizationLedgerById;
