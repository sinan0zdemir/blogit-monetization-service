const { HttpServerError, BadRequestError } = require("common");

const { MonetizationLedger } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getMonetizationLedgerByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const monetizationLedger = await MonetizationLedger.findOne({
      where: { ...query, isActive: true },
    });

    if (!monetizationLedger) return null;
    return monetizationLedger.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingMonetizationLedgerByQuery",
      err,
    );
  }
};

module.exports = getMonetizationLedgerByQuery;
