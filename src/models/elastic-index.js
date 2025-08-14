const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const articleAccessOrderMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  articleId: { type: "keyword", index: true },
  price: { type: "double", index: false },
  currency: { type: "keyword", index: false },
  status: { type: "keyword", index: true },
  status_: { type: "keyword" },
  statusUpdateDate: { type: "date", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const earningMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  articleAccessOrderId: { type: "keyword", index: true },
  beneficiaryType: { type: "keyword", index: true },
  beneficiaryType_: { type: "keyword" },
  beneficiaryId: { type: "keyword", index: true },
  amount: { type: "double", index: false },
  currency: { type: "keyword", index: false },
  payoutId: { type: "keyword", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const payoutMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  beneficiaryType: { type: "keyword", index: true },
  beneficiaryType_: { type: "keyword" },
  beneficiaryId: { type: "keyword", index: true },
  amount: { type: "double", index: false },
  currency: { type: "keyword", index: false },
  scheduledAt: { type: "date", index: true },
  stripePayoutId: { type: "keyword", index: false },
  status: { type: "keyword", index: true },
  status_: { type: "keyword" },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const monetizationLedgerMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  eventType: { type: "keyword", index: true },
  eventType_: { type: "keyword" },
  mainObjectType: { type: "keyword", index: true },
  mainObjectType_: { type: "keyword" },
  mainObjectId: { type: "keyword", index: false },
  userId: { type: "keyword", index: true },
  amount: { type: "double", index: false },
  currency: { type: "keyword", index: false },
  description: { type: "keyword", index: false },
  stripeEventId: { type: "keyword", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const articleAccessOrderPaymentMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  ownerId: { type: "keyword", index: true },
  orderId: { type: "keyword", index: true },
  paymentId: { type: "keyword", index: true },
  paymentStatus: { type: "keyword", index: true },
  statusLiteral: { type: "keyword", index: true },
  redirectUrl: { type: "keyword", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const paymentCustomerMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  userId: { type: "keyword", index: true },
  customerId: { type: "keyword", index: true },
  platform: { type: "keyword", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const paymentMethodMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  paymentMethodId: { type: "keyword", index: true },
  userId: { type: "keyword", index: true },
  customerId: { type: "keyword", index: true },
  cardHolderName: { type: "keyword", index: true },
  cardHolderZip: { type: "keyword", index: true },
  platform: { type: "keyword", index: true },
  cardInfo: { properties: {} },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping("articleAccessOrder", articleAccessOrderMapping);
    await new ElasticIndexer("articleAccessOrder").updateMapping(
      articleAccessOrderMapping,
    );
    ElasticIndexer.addMapping("earning", earningMapping);
    await new ElasticIndexer("earning").updateMapping(earningMapping);
    ElasticIndexer.addMapping("payout", payoutMapping);
    await new ElasticIndexer("payout").updateMapping(payoutMapping);
    ElasticIndexer.addMapping("monetizationLedger", monetizationLedgerMapping);
    await new ElasticIndexer("monetizationLedger").updateMapping(
      monetizationLedgerMapping,
    );
    ElasticIndexer.addMapping(
      "articleAccessOrderPayment",
      articleAccessOrderPaymentMapping,
    );
    await new ElasticIndexer("articleAccessOrderPayment").updateMapping(
      articleAccessOrderPaymentMapping,
    );
    ElasticIndexer.addMapping("paymentCustomer", paymentCustomerMapping);
    await new ElasticIndexer("paymentCustomer").updateMapping(
      paymentCustomerMapping,
    );
    ElasticIndexer.addMapping("paymentMethod", paymentMethodMapping);
    await new ElasticIndexer("paymentMethod").updateMapping(
      paymentMethodMapping,
    );
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
