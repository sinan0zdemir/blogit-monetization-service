const { DataTypes } = require("sequelize");
const { getEnumValue } = require("serviceCommon");
const { ElasticIndexer } = require("serviceCommon");
const updateElasticIndexMappings = require("./elastic-index");
const { hexaLogger } = require("common");

const ArticleAccessOrder = require("./articleAccessOrder");
const Earning = require("./earning");
const Payout = require("./payout");
const MonetizationLedger = require("./monetizationLedger");
const ArticleAccessOrderPayment = require("./articleAccessOrderPayment");
const PaymentCustomer = require("./paymentCustomer");
const PaymentMethod = require("./paymentMethod");

ArticleAccessOrder.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const statusOptions = ["created", "started", "canceled", "failed", "paid"];
  const dataTypestatusArticleAccessOrder = typeof data.status;
  const enumIndexstatusArticleAccessOrder =
    dataTypestatusArticleAccessOrder === "string"
      ? statusOptions.indexOf(data.status)
      : data.status;
  data.status_idx = enumIndexstatusArticleAccessOrder;
  data.status =
    enumIndexstatusArticleAccessOrder > -1
      ? statusOptions[enumIndexstatusArticleAccessOrder]
      : undefined;

  data._owner = data.userId ?? undefined;
  return data;
};

Earning.prototype.getData = function () {
  const data = this.dataValues;

  data.articleAccessOrder = this.articleAccessOrder
    ? this.articleAccessOrder.getData()
    : undefined;
  data.payout = this.payout ? this.payout.getData() : undefined;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const beneficiaryTypeOptions = ["author", "domain"];
  const dataTypebeneficiaryTypeEarning = typeof data.beneficiaryType;
  const enumIndexbeneficiaryTypeEarning =
    dataTypebeneficiaryTypeEarning === "string"
      ? beneficiaryTypeOptions.indexOf(data.beneficiaryType)
      : data.beneficiaryType;
  data.beneficiaryType_idx = enumIndexbeneficiaryTypeEarning;
  data.beneficiaryType =
    enumIndexbeneficiaryTypeEarning > -1
      ? beneficiaryTypeOptions[enumIndexbeneficiaryTypeEarning]
      : undefined;

  return data;
};

Earning.belongsTo(ArticleAccessOrder, {
  as: "articleAccessOrder",
  foreignKey: "articleAccessOrderId",
  targetKey: "id",
  constraints: false,
});

Earning.belongsTo(Payout, {
  as: "payout",
  foreignKey: "payoutId",
  targetKey: "id",
  constraints: false,
});

Payout.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const beneficiaryTypeOptions = ["author", "domain"];
  const dataTypebeneficiaryTypePayout = typeof data.beneficiaryType;
  const enumIndexbeneficiaryTypePayout =
    dataTypebeneficiaryTypePayout === "string"
      ? beneficiaryTypeOptions.indexOf(data.beneficiaryType)
      : data.beneficiaryType;
  data.beneficiaryType_idx = enumIndexbeneficiaryTypePayout;
  data.beneficiaryType =
    enumIndexbeneficiaryTypePayout > -1
      ? beneficiaryTypeOptions[enumIndexbeneficiaryTypePayout]
      : undefined;
  // set enum Index and enum value
  const statusOptions = [
    "scheduled",
    "processing",
    "completed",
    "failed",
    "suspended",
    "canceled",
  ];
  const dataTypestatusPayout = typeof data.status;
  const enumIndexstatusPayout =
    dataTypestatusPayout === "string"
      ? statusOptions.indexOf(data.status)
      : data.status;
  data.status_idx = enumIndexstatusPayout;
  data.status =
    enumIndexstatusPayout > -1
      ? statusOptions[enumIndexstatusPayout]
      : undefined;

  return data;
};

MonetizationLedger.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  // set enum Index and enum value
  const eventTypeOptions = [
    "purchase",
    "refund",
    "payout",
    "stripe_event",
    "error",
  ];
  const dataTypeeventTypeMonetizationLedger = typeof data.eventType;
  const enumIndexeventTypeMonetizationLedger =
    dataTypeeventTypeMonetizationLedger === "string"
      ? eventTypeOptions.indexOf(data.eventType)
      : data.eventType;
  data.eventType_idx = enumIndexeventTypeMonetizationLedger;
  data.eventType =
    enumIndexeventTypeMonetizationLedger > -1
      ? eventTypeOptions[enumIndexeventTypeMonetizationLedger]
      : undefined;
  // set enum Index and enum value
  const mainObjectTypeOptions = ["order", "earning", "payout"];
  const dataTypemainObjectTypeMonetizationLedger = typeof data.mainObjectType;
  const enumIndexmainObjectTypeMonetizationLedger =
    dataTypemainObjectTypeMonetizationLedger === "string"
      ? mainObjectTypeOptions.indexOf(data.mainObjectType)
      : data.mainObjectType;
  data.mainObjectType_idx = enumIndexmainObjectTypeMonetizationLedger;
  data.mainObjectType =
    enumIndexmainObjectTypeMonetizationLedger > -1
      ? mainObjectTypeOptions[enumIndexmainObjectTypeMonetizationLedger]
      : undefined;

  return data;
};

ArticleAccessOrderPayment.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.ownerId ?? undefined;
  return data;
};

PaymentCustomer.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.userId ?? undefined;
  return data;
};

PaymentMethod.prototype.getData = function () {
  const data = this.dataValues;

  for (const key of Object.keys(data)) {
    if (key.startsWith("json_")) {
      data[key] = JSON.parse(data[key]);
      const newKey = key.slice(5);
      data[newKey] = data[key];
      delete data[key];
    }
  }

  data._owner = data.userId ?? undefined;
  return data;
};

module.exports = {
  ArticleAccessOrder,
  Earning,
  Payout,
  MonetizationLedger,
  ArticleAccessOrderPayment,
  PaymentCustomer,
  PaymentMethod,
  updateElasticIndexMappings,
};
