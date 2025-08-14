const { HttpServerError } = require("common");

let { Payout } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getPayoutById = async (payoutId) => {
  try {
    const payout = Array.isArray(payoutId)
      ? await Payout.findAll({
          where: {
            id: { [Op.in]: payoutId },
            isActive: true,
          },
        })
      : await Payout.findOne({
          where: {
            id: payoutId,
            isActive: true,
          },
        });

    if (!payout) {
      return null;
    }
    return Array.isArray(payoutId)
      ? payout.map((item) => item.getData())
      : payout.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError("errMsg_dbErrorWhenRequestingPayoutById", err);
  }
};

module.exports = getPayoutById;
