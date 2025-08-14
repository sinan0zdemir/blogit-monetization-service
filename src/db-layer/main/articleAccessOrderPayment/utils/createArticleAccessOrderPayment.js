const { HttpServerError, BadRequestError } = require("common");

const { ElasticIndexer } = require("serviceCommon");

const { ArticleAccessOrderPayment } = require("models");
const { hexaLogger, newUUID } = require("common");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer(
    "articleAccessOrderPayment",
    this.session,
    this.requestId,
  );
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = [
    "orderId",
    "paymentId",
    "paymentStatus",
    "statusLiteral",
  ];

  requiredFields.forEach((field) => {
    if (data[field] === null || data[field] === undefined) {
      throw new BadRequestError(
        `Field "${field}" is required and cannot be null or undefined.`,
      );
    }
  });

  if (!data.id) {
    data.id = newUUID();
  }
};

const createArticleAccessOrderPayment = async (data) => {
  try {
    validateData(data);

    const newarticleAccessOrderPayment =
      await ArticleAccessOrderPayment.create(data);
    const _data = newarticleAccessOrderPayment.getData();
    await indexDataToElastic(_data);
    return _data;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenCreatingArticleAccessOrderPayment",
      err,
    );
  }
};

module.exports = createArticleAccessOrderPayment;
