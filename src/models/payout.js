const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Represents a scheduled or completed payout to an author or domain. Holds amount, beneficiary, status, and Stripe payout identifiers.
const Payout = sequelize.define(
  "payout",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    beneficiaryType: {
      // Beneficiary of this payout: 0=author, 1=domain.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "author",
    },
    beneficiaryId: {
      // ID of author (user) or domain being paid out.
      type: DataTypes.UUID,
      allowNull: false,
    },
    amount: {
      // Total amount to be paid out in this payout batch.
      type: DataTypes.DOUBLE,
      allowNull: false,
    },
    currency: {
      // Payout currency code.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "usd",
    },
    scheduledAt: {
      // When this payout is scheduled (for reporting and concurrency control).
      type: DataTypes.DATE,
      allowNull: false,
    },
    stripePayoutId: {
      // Stripe payout identifier (if known). Used for payout verification/reconciliation.
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      // Payout process status: 0=scheduled, 1=processing, 2=completed, 3=failed, 4=suspended, 5=canceled.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "scheduled",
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
        fields: ["beneficiaryType"],
      },
      {
        unique: false,
        fields: ["beneficiaryId"],
      },
      {
        unique: false,
        fields: ["scheduledAt"],
      },
      {
        unique: false,
        fields: ["status"],
      },

      {
        unique: true,
        fields: ["beneficiaryType", "beneficiaryId", "scheduledAt"],
        where: { isActive: true },
      },
    ],
  },
);

module.exports = Payout;
