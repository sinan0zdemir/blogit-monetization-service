const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class PaymentMethodQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("paymentMethod", [], Op.and, Op.eq, input, wClause);
  }
}
class PaymentMethodQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("paymentMethod", []);
  }
}

module.exports = {
  PaymentMethodQueryCache,
  PaymentMethodQueryCacheInvalidator,
};
