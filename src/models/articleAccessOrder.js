const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Represents a single user&#39;s purchase/access of a premium/pay-to-read article. Tracks payment, status, and Stripe order data. Triggers Stripe payment flow.
const ArticleAccessOrder = sequelize.define(
  "articleAccessOrder",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    userId: {
      // ID of the user purchasing access to the article.
      type: DataTypes.UUID,
      allowNull: false,
    },
    articleId: {
      // ID of the article being purchased (premium/pay-to-read).
      type: DataTypes.UUID,
      allowNull: false,
    },
    price: {
      // Amount charged for premium article access at time of order.
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    currency: {
      // Currency code for transaction (e.g. usd, eur).
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "usd",
    },
    status: {
      // Payment/order status for the access purchase (0=created, 1=started, 2=canceled, 3=failed, 4=paid).
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "created",
    },
    statusUpdateDate: {
      // Datetime when order/payment status last updated (for Stripe).
      type: DataTypes.DATE,
      allowNull: true,
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: true,
    },
  },
  {
    indexes: [
      {
        unique: false,
        fields: ["userId"],
      },
      {
        unique: false,
        fields: ["articleId"],
      },
      {
        unique: false,
        fields: ["status"],
      },

      {
        unique: true,
        fields: ["userId", "articleId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = ArticleAccessOrder;
