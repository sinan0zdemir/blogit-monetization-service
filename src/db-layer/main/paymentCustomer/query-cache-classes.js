const { QueryCache, QueryCacheInvalidator } = require("common");

const { Op } = require("sequelize");

class PaymentCustomerQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("paymentCustomer", [], Op.and, Op.eq, input, wClause);
  }
}
class PaymentCustomerQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("paymentCustomer", []);
  }
}

module.exports = {
  PaymentCustomerQueryCache,
  PaymentCustomerQueryCacheInvalidator,
};
