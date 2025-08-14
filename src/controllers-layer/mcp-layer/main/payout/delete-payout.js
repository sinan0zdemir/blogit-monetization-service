const { DeletePayoutManager } = require("managers");
const { z } = require("zod");

const MonetizationMcpController = require("../../MonetizationServiceMcpController");

class DeletePayoutMcpController extends MonetizationMcpController {
  constructor(params) {
    super("deletePayout", "deletepayout", params);
    this.dataName = "payout";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeletePayoutManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        payout: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            beneficiaryType: z
              .enum(["author", "domain"])
              .describe("Beneficiary of this payout: 0=author, 1=domain."),
            beneficiaryId: z
              .string()
              .uuid()
              .describe("ID of author (user) or domain being paid out."),
            amount: z
              .number()
              .describe("Total amount to be paid out in this payout batch."),
            currency: z.string().max(255).describe("Payout currency code."),
            scheduledAt: z
              .string()
              .describe(
                "When this payout is scheduled (for reporting and concurrency control).",
              ),
            stripePayoutId: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe(
                "Stripe payout identifier (if known). Used for payout verification/reconciliation.",
              ),
            status: z
              .enum([
                "scheduled",
                "processing",
                "completed",
                "failed",
                "suspended",
                "canceled",
              ])
              .describe(
                "Payout process status: 0=scheduled, 1=processing, 2=completed, 3=failed, 4=suspended, 5=canceled.",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents a scheduled or completed payout to an author or domain. Holds amount, beneficiary, status, and Stripe payout identifiers.",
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
      payoutId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be deleted",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "deletePayout",
    description:
      "Delete (soft) a payout record (may be needed for correction/audit).",
    parameters: DeletePayoutMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deletePayoutMcpController = new DeletePayoutMcpController(
        mcpParams,
      );
      try {
        const result = await deletePayoutMcpController.processRequest();
        //return DeletePayoutMcpController.getOutputSchema().parse(result);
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
