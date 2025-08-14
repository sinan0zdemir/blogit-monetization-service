const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class ArticleAccessOrderPaymentQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("articleAccessOrderPayment", [], Op.and, Op.eq, input, wClause);
  }
}
class ArticleAccessOrderPaymentQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("articleAccessOrderPayment", []);
  }
}

module.exports = {
  ArticleAccessOrderPaymentQueryCache,
  ArticleAccessOrderPaymentQueryCacheInvalidator,
};
