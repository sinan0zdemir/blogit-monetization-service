const { sequelize } = require("common");
const { DataTypes } = require("sequelize");

//Monetization transaction ledger for all monetary actions (purchase, refund, payout, Stripe events, errors). Used for audits, analytics, and operational traceability.
const MonetizationLedger = sequelize.define(
  "monetizationLedger",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    eventType: {
      // Event type for this ledger entry: 0=purchase, 1=refund, 2=payout, 3=stripe_event, 4=error.
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "purchase",
    },
    mainObjectType: {
      // Type of object linked: 0=order, 1=earning, 2=payout.
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "order",
    },
    mainObjectId: {
      // Id of the relevant object (order, earning, or payout).
      type: DataTypes.UUID,
      allowNull: true,
    },
    userId: {
      // User involved (payer or beneficiary/actor, depending on event).
      type: DataTypes.UUID,
      allowNull: true,
    },
    amount: {
      // Amount involved (positive or negative).
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    currency: {
      // Currency for monetary events.
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "usd",
    },
    description: {
      // Description or note for event (optional).
      type: DataTypes.STRING,
      allowNull: true,
    },
    stripeEventId: {
      // Stripe event or object id involved (if relevant).
      type: DataTypes.STRING,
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
        fields: ["eventType"],
      },
      {
        unique: false,
        fields: ["mainObjectType"],
      },
      {
        unique: false,
        fields: ["userId"],
      },
    ],
  },
);

module.exports = MonetizationLedger;
