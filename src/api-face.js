const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "blogit - monetization",
    brand: {
      name: "blogit",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "monetization",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "ArticleAccessOrder",
        description:
          "Represents a single user&#39;s purchase/access of a premium/pay-to-read article. Tracks payment, status, and Stripe order data. Triggers Stripe payment flow.",
        reference: {
          tableName: "articleAccessOrder",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "articleId",
              type: "ID",
            },

            {
              name: "price",
              type: "Double",
            },

            {
              name: "currency",
              type: "String",
            },

            {
              name: "status",
              type: "Enum",
            },

            {
              name: "statusUpdateDate",
              type: "Date",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/articleaccessorders/{articleAccessOrderId}",
            title: "getArticleAccessOrder",
            query: [],

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/articleaccessorders",
            title: "createArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {
                articleId: "ID",
                price: "Double",
                currency: "String",
                status: "Enum",
                statusUpdateDate: "Date",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/articleaccessorders/{articleAccessOrderId}",
            title: "updateArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {
                status: "Enum",
                statusUpdateDate: "Date",
              },
            },

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/articleaccessorders/{articleAccessOrderId}",
            title: "deleteArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/articleaccessorders",
            title: "listArticleAccessOrders",
            query: [],

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/startcheckout/articleAccessOrder/{articleAccessOrderId}",
            title: "checkoutstartArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/completecheckout/articleAccessOrder/{articleAccessOrderId}",
            title: "checkoutcompleteArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/refreshcheckout/articleAccessOrder/{articleAccessOrderId}",
            title: "checkoutrefreshArticleAccessOrder",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "articleAccessOrderId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },
        ],
      },

      {
        name: "Earning",
        description:
          "Represents an earning allocation for a successful premium article purchase. Maps who/what earned and how much, references article, author, may reference a domain. Used in payout aggregation.",
        reference: {
          tableName: "earning",
          properties: [
            {
              name: "articleAccessOrderId",
              type: "ID",
            },

            {
              name: "beneficiaryType",
              type: "Enum",
            },

            {
              name: "beneficiaryId",
              type: "ID",
            },

            {
              name: "amount",
              type: "Double",
            },

            {
              name: "currency",
              type: "String",
            },

            {
              name: "payoutId",
              type: "ID",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/earnings/{earningId}",
            title: "getEarning",
            query: [],

            parameters: [
              {
                key: "earningId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/earnings",
            title: "createEarning",
            query: [],

            body: {
              type: "json",
              content: {
                articleAccessOrderId: "ID",
                beneficiaryType: "Enum",
                beneficiaryId: "ID",
                amount: "Double",
                currency: "String",
                payoutId: "ID",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/earnings/{earningId}",
            title: "updateEarning",
            query: [],

            body: {
              type: "json",
              content: {
                payoutId: "ID",
              },
            },

            parameters: [
              {
                key: "earningId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/earnings/{earningId}",
            title: "deleteEarning",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "earningId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/earnings",
            title: "listEarnings",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "Payout",
        description:
          "Represents a scheduled or completed payout to an author or domain. Holds amount, beneficiary, status, and Stripe payout identifiers.",
        reference: {
          tableName: "payout",
          properties: [
            {
              name: "beneficiaryType",
              type: "Enum",
            },

            {
              name: "beneficiaryId",
              type: "ID",
            },

            {
              name: "amount",
              type: "Double",
            },

            {
              name: "currency",
              type: "String",
            },

            {
              name: "scheduledAt",
              type: "Date",
            },

            {
              name: "stripePayoutId",
              type: "String",
            },

            {
              name: "status",
              type: "Enum",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/payouts/{payoutId}",
            title: "getPayout",
            query: [],

            parameters: [
              {
                key: "payoutId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/payouts",
            title: "createPayout",
            query: [],

            body: {
              type: "json",
              content: {
                beneficiaryType: "Enum",
                beneficiaryId: "ID",
                amount: "Double",
                currency: "String",
                scheduledAt: "Date",
                stripePayoutId: "String",
                status: "Enum",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/payouts/{payoutId}",
            title: "updatePayout",
            query: [],

            body: {
              type: "json",
              content: {
                amount: "Double",
                stripePayoutId: "String",
                status: "Enum",
              },
            },

            parameters: [
              {
                key: "payoutId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/payouts/{payoutId}",
            title: "deletePayout",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "payoutId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/payouts",
            title: "listPayouts",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "MonetizationLedger",
        description:
          "Monetization transaction ledger for all monetary actions (purchase, refund, payout, Stripe events, errors). Used for audits, analytics, and operational traceability.",
        reference: {
          tableName: "monetizationLedger",
          properties: [
            {
              name: "eventType",
              type: "Enum",
            },

            {
              name: "mainObjectType",
              type: "Enum",
            },

            {
              name: "mainObjectId",
              type: "ID",
            },

            {
              name: "userId",
              type: "ID",
            },

            {
              name: "amount",
              type: "Double",
            },

            {
              name: "currency",
              type: "String",
            },

            {
              name: "description",
              type: "String",
            },

            {
              name: "stripeEventId",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/monetizationledgers/{monetizationLedgerId}",
            title: "getMonetizationLedger",
            query: [],

            parameters: [
              {
                key: "monetizationLedgerId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/monetizationledgers",
            title: "createMonetizationLedger",
            query: [],

            body: {
              type: "json",
              content: {
                eventType: "Enum",
                mainObjectType: "Enum",
                mainObjectId: "ID",
                userId: "ID",
                amount: "Double",
                currency: "String",
                description: "String",
                stripeEventId: "String",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/monetizationledgers/{monetizationLedgerId}",
            title: "updateMonetizationLedger",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "monetizationLedgerId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/monetizationledgers/{monetizationLedgerId}",
            title: "deleteMonetizationLedger",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "monetizationLedgerId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/monetizationledger",
            title: "listMonetizationLedger",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "ArticleAccessOrderPayment",
        description:
          "A payment storage object to store the payment life cyle of orders based on articleAccessOrder object. It is autocreated based on the source object&#39;s checkout config",
        reference: {
          tableName: "articleAccessOrderPayment",
          properties: [
            {
              name: "ownerId",
              type: "ID",
            },

            {
              name: "orderId",
              type: "ID",
            },

            {
              name: "paymentId",
              type: "String",
            },

            {
              name: "paymentStatus",
              type: "String",
            },

            {
              name: "statusLiteral",
              type: "String",
            },

            {
              name: "redirectUrl",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/payment/{articleAccessOrderPaymentId}",
            title: "getPayment",
            query: [],

            parameters: [
              {
                key: "articleAccessOrderPaymentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/paymentbyorderid/{articleAccessOrderPaymentId}",
            title: "getPaymentByOrderId",
            query: [],

            parameters: [
              {
                key: "articleAccessOrderPaymentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/paymentbypaymentid/{articleAccessOrderPaymentId}",
            title: "getPaymentByPaymentId",
            query: [],

            parameters: [
              {
                key: "articleAccessOrderPaymentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "POST",
            url: "/payment",
            title: "createPayment",
            query: [],

            body: {
              type: "json",
              content: {
                orderId: "ID",
                paymentId: "String",
                paymentStatus: "String",
                statusLiteral: "String",
                redirectUrl: "String",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "PATCH",
            url: "/payment/{articleAccessOrderPaymentId}",
            title: "updatePayment",
            query: [],

            body: {
              type: "json",
              content: {
                paymentId: "String",
                paymentStatus: "String",
                statusLiteral: "String",
                redirectUrl: "String",
              },
            },

            parameters: [
              {
                key: "articleAccessOrderPaymentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/payments",
            title: "listPayments",
            query: [],

            parameters: [],
            headers: [],
          },

          {
            isAuth: true,
            method: "DELETE",
            url: "/payment/{articleAccessOrderPaymentId}",
            title: "deletePayment",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "articleAccessOrderPaymentId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },
        ],
      },

      {
        name: "PaymentCustomer",
        description:
          "A payment storage object to store the customer values of the payment platform",
        reference: {
          tableName: "paymentCustomer",
          properties: [
            {
              name: "userId",
              type: "ID",
            },

            {
              name: "customerId",
              type: "String",
            },

            {
              name: "platform",
              type: "String",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/paymentcustomers/{userId}",
            title: "getCustomerByUserId",
            query: [],

            parameters: [
              {
                key: "userId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: true,
            method: "GET",
            url: "/customers",
            title: "listCustomers",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "PaymentMethod",
        description:
          "A payment storage object to store the payment methods of the platform customers",
        reference: {
          tableName: "paymentMethod",
          properties: [
            {
              name: "paymentMethodId",
              type: "String",
            },

            {
              name: "userId",
              type: "ID",
            },

            {
              name: "customerId",
              type: "String",
            },

            {
              name: "cardHolderName",
              type: "String",
            },

            {
              name: "cardHolderZip",
              type: "String",
            },

            {
              name: "platform",
              type: "String",
            },

            {
              name: "cardInfo",
              type: "Object",
            },
          ],
        },
        endpoints: [
          {
            isAuth: true,
            method: "GET",
            url: "/listethods",
            title: "listethods",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },
    ],
  };

  inject(app, config);
};
