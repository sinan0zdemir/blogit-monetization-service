const { HttpServerError, BadRequestError } = require("common");

const { Payout } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getPayoutByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const payout = await Payout.findOne({
      where: { ...query, isActive: true },
    });

    if (!payout) return null;
    return payout.getData();
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingPayoutByQuery", err);
  }
};

module.exports = getPayoutByQuery;
