const { HttpServerError, BadRequestError } = require("common");

const { MonetizationLedger } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getMonetizationLedgerListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const monetizationLedger = await MonetizationLedger.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!monetizationLedger || monetizationLedger.length === 0) return [];

    //      if (!monetizationLedger || monetizationLedger.length === 0) {
    //      throw new NotFoundError(
    //      `MonetizationLedger with the specified criteria not found`
    //  );
    //}

    return monetizationLedger.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingMonetizationLedgerListByQuery",
      err,
    );
  }
};

module.exports = getMonetizationLedgerListByQuery;
