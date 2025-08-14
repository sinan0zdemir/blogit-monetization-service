const { CreateMonetizationLedgerManager } = require("managers");
const { z } = require("zod");

const MonetizationMcpController = require("../../MonetizationServiceMcpController");

class CreateMonetizationLedgerMcpController extends MonetizationMcpController {
  constructor(params) {
    super("createMonetizationLedger", "createmonetizationledger", params);
    this.dataName = "monetizationLedger";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateMonetizationLedgerManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        monetizationLedger: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            eventType: z
              .enum(["purchase", "refund", "payout", "stripe_event", "error"])
              .describe(
                "Event type for this ledger entry: 0=purchase, 1=refund, 2=payout, 3=stripe_event, 4=error.",
              ),
            mainObjectType: z
              .enum(["order", "earning", "payout"])
              .optional()
              .nullable()
              .describe("Type of object linked: 0=order, 1=earning, 2=payout."),
            mainObjectId: z
              .string()
              .uuid()
              .optional()
              .nullable()
              .describe(
                "Id of the relevant object (order, earning, or payout).",
              ),
            userId: z
              .string()
              .uuid()
              .optional()
              .nullable()
              .describe(
                "User involved (payer or beneficiary/actor, depending on event).",
              ),
            amount: z
              .number()
              .optional()
              .nullable()
              .describe("Amount involved (positive or negative)."),
            currency: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Currency for monetary events."),
            description: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Description or note for event (optional)."),
            stripeEventId: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Stripe event or object id involved (if relevant)."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Monetization transaction ledger for all monetary actions (purchase, refund, payout, Stripe events, errors). Used for audits, analytics, and operational traceability.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      accessToken: z
        .string()
        .optional()
        .describe(
          "The access token which is returned from a login request or given by user. This access token will override if there is any bearer or OAuth token in the mcp client. If not given the request will be made with the system (bearer or OAuth) token. For public routes you dont need to deifne any access token.",
        ),
      eventType: z
        .enum([])
        .describe(
          "Event type for this ledger entry: 0=purchase, 1=refund, 2=payout, 3=stripe_event, 4=error.",
        ),

      mainObjectType: z
        .enum([])
        .optional()
        .describe("Type of object linked: 0=order, 1=earning, 2=payout."),

      mainObjectId: z
        .string()
        .uuid()
        .optional()
        .describe("Id of the relevant object (order, earning, or payout)."),

      userId: z
        .string()
        .uuid()
        .optional()
        .describe(
          "User involved (payer or beneficiary/actor, depending on event).",
        ),

      amount: z
        .number()
        .optional()
        .describe("Amount involved (positive or negative)."),

      currency: z
        .string()
        .max(255)
        .optional()
        .describe("Currency for monetary events."),

      description: z
        .string()
        .max(255)
        .optional()
        .describe("Description or note for event (optional)."),

      stripeEventId: z
        .string()
        .max(255)
        .optional()
        .describe("Stripe event or object id involved (if relevant)."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createMonetizationLedger",
    description:
      "Create a new ledger entry for a monetization event (purchase, refund, payout, Stripe event, error, etc).",
    parameters: CreateMonetizationLedgerMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createMonetizationLedgerMcpController =
        new CreateMonetizationLedgerMcpController(mcpParams);
      try {
        const result =
          await createMonetizationLedgerMcpController.processRequest();
        //return CreateMonetizationLedgerMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
