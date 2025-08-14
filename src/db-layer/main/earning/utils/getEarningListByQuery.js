const { HttpServerError, BadRequestError } = require("common");

const { Earning } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getEarningListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const earning = await Earning.findAll({
      where: { ...query, isActive: true },
    });

    //should i add not found error or only return empty array?
    if (!earning || earning.length === 0) return [];

    //      if (!earning || earning.length === 0) {
    //      throw new NotFoundError(
    //      `Earning with the specified criteria not found`
    //  );
    //}

    return earning.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingEarningListByQuery",
      err,
    );
  }
};

module.exports = getEarningListByQuery;
