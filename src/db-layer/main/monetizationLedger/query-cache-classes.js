const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class MonetizationLedgerQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("monetizationLedger", [], Op.and, Op.eq, input, wClause);
  }
}
class MonetizationLedgerQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("monetizationLedger", []);
  }
}

module.exports = {
  MonetizationLedgerQueryCache,
  MonetizationLedgerQueryCacheInvalidator,
};
