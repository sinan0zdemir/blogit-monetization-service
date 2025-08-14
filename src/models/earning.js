const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Represents an earning allocation for a successful premium article purchase. Maps who/what earned and how much, references article, author, may reference a domain. Used in payout aggregation.
const Earning = sequelize.define(
  "earning",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    articleAccessOrderId: {
      // ID of the original article access order (purchase) that generated this earning.
      type: DataTypes.UUID,
      allowNull: false,
    },
    beneficiaryType: {
      // Who/what is credited the earning: 0=author, 1=domain.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "author",
    },
    beneficiaryId: {
      // ID of the beneficiary (author: userId, or domain: domainId) who receives the earning.
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount: {
      // Amount allocated to the beneficiary from the purchase.
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    currency: {
      // Currency code for the earning.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "usd",
    },
    payoutId: {
      // References payout to which this earning is (or will be) attached (if paid out).
      type: DataTypes.UUID,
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
        fields: ["articleAccessOrderId"],
      },
      {
        unique: false,
        fields: ["beneficiaryType"],
      },
      {
        unique: false,
        fields: ["beneficiaryId"],
      },

      {
        unique: true,
        fields: ["articleAccessOrderId", "beneficiaryType", "beneficiaryId"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = Earning;
