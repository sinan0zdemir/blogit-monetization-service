const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class PayoutQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("payout", [], Op.and, Op.eq, input, wClause);
  }
}
class PayoutQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("payout", []);
  }
}

module.exports = {
  PayoutQueryCache,
  PayoutQueryCacheInvalidator,
};
