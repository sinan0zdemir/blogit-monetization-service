const { HttpServerError, BadRequestError } = require("common");

const { Earning } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");

const getEarningByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const earning = await Earning.findOne({
      where: { ...query, isActive: true },
    });

    if (!earning) return null;
    return earning.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingEarningByQuery",
      err,
    );
  }
};

module.exports = getEarningByQuery;
