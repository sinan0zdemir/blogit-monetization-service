const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { ArticleAccessOrder } = require("models");
const { Op } = require("sequelize");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer("articleAccessOrder");
  await elasticIndexer.indexData(data);
};

const updateArticleAccessOrderOrderStatusById = async (id, status) => {
  try {
    const whereClause = { id, isActive: true };

    const existingDoc = await ArticleAccessOrder.findOne({
      where: whereClause,
    });
    if (!existingDoc) {
      throw new NotFoundError(`Record with ID ${id} not found.`);
    }

    const options = { where: whereClause, returning: true };
    const dataClause = {
      //something off here no?
      status: status,
      statusUpdateDate: new Date(),
    };

    const [rowsCount, [dbDoc]] = await ArticleAccessOrder.update(
      dataClause,
      options,
    );
    if (!dbDoc) {
      throw new NotFoundError("Record not found for update.");
    }
    const _data = dbDoc.getData();
    await indexDataToElastic(_data);
    return _data;
  } catch (err) {
    throw new HttpServerError(
      "An unexpected error occurred during the update operation.",
      err,
    );
  }
};

module.exports = updateArticleAccessOrderOrderStatusById;
