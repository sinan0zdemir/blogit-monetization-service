const { HttpServerError } = require("common");

let { Earning } = require("models");
const { hexaLogger } = require("common");
const { Op } = require("sequelize");

const getEarningById = async (earningId) => {
  try {
    const earning = Array.isArray(earningId)
      ? await Earning.findAll({
          where: {
            id: { [Op.in]: earningId },
            isActive: true,
          },
        })
      : await Earning.findOne({
          where: {
            id: earningId,
            isActive: true,
          },
        });

    if (!earning) {
      return null;
    }
    return Array.isArray(earningId)
      ? earning.map((item) => item.getData())
      : earning.getData();
  } catch (err) {
    console.log(err);
    throw new HttpServerError("errMsg_dbErrorWhenRequestingEarningById", err);
  }
};

module.exports = getEarningById;
