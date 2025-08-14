const {
  getArticleAccessOrderById,
  getIdListOfArticleAccessOrderByField,
} = require("dbLayer");
const { getEarningById, getIdListOfEarningByField } = require("dbLayer");
const { getPayoutById, getIdListOfPayoutByField } = require("dbLayer");
const {
  getMonetizationLedgerById,
  getIdListOfMonetizationLedgerByField,
} = require("dbLayer");
const {
  getArticleAccessOrderPaymentById,
  getIdListOfArticleAccessOrderPaymentByField,
} = require("dbLayer");
const {
  getPaymentCustomerById,
  getIdListOfPaymentCustomerByField,
} = require("dbLayer");
const {
  getPaymentMethodById,
  getIdListOfPaymentMethodByField,
} = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexArticleAccessOrderData = async () => {
  const articleAccessOrderIndexer = new ElasticIndexer("articleAccessOrder", {
    isSilent: true,
  });
  console.log("Starting to update indexes for ArticleAccessOrder");

  const idList =
    (await getIdListOfArticleAccessOrderByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getArticleAccessOrderById(chunk);
    if (dataList.length) {
      await articleAccessOrderIndexer.indexBulkData(dataList);
      await articleAccessOrderIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexEarningData = async () => {
  const earningIndexer = new ElasticIndexer("earning", { isSilent: true });
  console.log("Starting to update indexes for Earning");

  const idList = (await getIdListOfEarningByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getEarningById(chunk);
    if (dataList.length) {
      await earningIndexer.indexBulkData(dataList);
      await earningIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexPayoutData = async () => {
  const payoutIndexer = new ElasticIndexer("payout", { isSilent: true });
  console.log("Starting to update indexes for Payout");

  const idList = (await getIdListOfPayoutByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getPayoutById(chunk);
    if (dataList.length) {
      await payoutIndexer.indexBulkData(dataList);
      await payoutIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexMonetizationLedgerData = async () => {
  const monetizationLedgerIndexer = new ElasticIndexer("monetizationLedger", {
    isSilent: true,
  });
  console.log("Starting to update indexes for MonetizationLedger");

  const idList =
    (await getIdListOfMonetizationLedgerByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getMonetizationLedgerById(chunk);
    if (dataList.length) {
      await monetizationLedgerIndexer.indexBulkData(dataList);
      await monetizationLedgerIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexArticleAccessOrderPaymentData = async () => {
  const articleAccessOrderPaymentIndexer = new ElasticIndexer(
    "articleAccessOrderPayment",
    { isSilent: true },
  );
  console.log("Starting to update indexes for ArticleAccessOrderPayment");

  const idList =
    (await getIdListOfArticleAccessOrderPaymentByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getArticleAccessOrderPaymentById(chunk);
    if (dataList.length) {
      await articleAccessOrderPaymentIndexer.indexBulkData(dataList);
      await articleAccessOrderPaymentIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexPaymentCustomerData = async () => {
  const paymentCustomerIndexer = new ElasticIndexer("paymentCustomer", {
    isSilent: true,
  });
  console.log("Starting to update indexes for PaymentCustomer");

  const idList =
    (await getIdListOfPaymentCustomerByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getPaymentCustomerById(chunk);
    if (dataList.length) {
      await paymentCustomerIndexer.indexBulkData(dataList);
      await paymentCustomerIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexPaymentMethodData = async () => {
  const paymentMethodIndexer = new ElasticIndexer("paymentMethod", {
    isSilent: true,
  });
  console.log("Starting to update indexes for PaymentMethod");

  const idList =
    (await getIdListOfPaymentMethodByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getPaymentMethodById(chunk);
    if (dataList.length) {
      await paymentMethodIndexer.indexBulkData(dataList);
      await paymentMethodIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexArticleAccessOrderData();
    console.log(
      "ArticleAccessOrder agregated data is indexed, total articleAccessOrders:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing ArticleAccessOrder data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexEarningData();
    console.log(
      "Earning agregated data is indexed, total earnings:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing Earning data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexPayoutData();
    console.log("Payout agregated data is indexed, total payouts:", dataCount);
  } catch (err) {
    console.log("Elastic Index Error When Syncing Payout data", err.toString());
  }

  try {
    const dataCount = await indexMonetizationLedgerData();
    console.log(
      "MonetizationLedger agregated data is indexed, total monetizationLedgers:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing MonetizationLedger data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexArticleAccessOrderPaymentData();
    console.log(
      "ArticleAccessOrderPayment agregated data is indexed, total articleAccessOrderPayments:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing ArticleAccessOrderPayment data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexPaymentCustomerData();
    console.log(
      "PaymentCustomer agregated data is indexed, total paymentCustomers:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing PaymentCustomer data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexPaymentMethodData();
    console.log(
      "PaymentMethod agregated data is indexed, total paymentMethods:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing PaymentMethod data",
      err.toString(),
    );
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
