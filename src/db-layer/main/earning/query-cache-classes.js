const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class EarningQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("earning", [], Op.and, Op.eq, input, wClause);
  }
}
class EarningQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("earning", []);
  }
}

module.exports = {
  EarningQueryCache,
  EarningQueryCacheInvalidator,
};
