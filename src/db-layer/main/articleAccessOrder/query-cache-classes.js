const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class ArticleAccessOrderQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("articleAccessOrder", [], Op.and, Op.eq, input, wClause);
  }
}
class ArticleAccessOrderQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("articleAccessOrder", []);
  }
}

module.exports = {
  ArticleAccessOrderQueryCache,
  ArticleAccessOrderQueryCacheInvalidator,
};
