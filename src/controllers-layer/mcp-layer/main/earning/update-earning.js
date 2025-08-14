const { UpdateEarningManager } = require("managers");
const { z } = require("zod");

const MonetizationMcpController = require("../../MonetizationServiceMcpController");

class UpdateEarningMcpController extends MonetizationMcpController {
  constructor(params) {
    super("updateEarning", "updateearning", params);
    this.dataName = "earning";
    this.crudType = "update";
  }

  createApiManager() {
    return new UpdateEarningManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        earning: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            articleAccessOrderId: z
              .string()
              .uuid()
              .describe(
                "ID of the original article access order (purchase) that generated this earning.",
              ),
            beneficiaryType: z
              .enum(["author", "domain"])
              .describe(
                "Who/what is credited the earning: 0=author, 1=domain.",
              ),
            beneficiaryId: z
              .string()
              .uuid()
              .describe(
                "ID of the beneficiary (author: userId, or domain: domainId) who receives the earning.",
              ),
            amount: z
              .number()
              .describe(
                "Amount allocated to the beneficiary from the purchase.",
              ),
            currency: z
              .string()
              .max(255)
              .describe("Currency code for the earning."),
            payoutId: z
              .string()
              .uuid()
              .optional()
              .nullable()
              .describe(
                "References payout to which this earning is (or will be) attached (if paid out).",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents an earning allocation for a successful premium article purchase. Maps who/what earned and how much, references article, author, may reference a domain. Used in payout aggregation.",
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
      earningId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be updated",
        ),

      payoutId: z
        .string()
        .uuid()
        .optional()
        .describe(
          "References payout to which this earning is (or will be) attached (if paid out).",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "updateEarning",
    description: "Update (assign payout) or flag an earning record.",
    parameters: UpdateEarningMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const updateEarningMcpController = new UpdateEarningMcpController(
        mcpParams,
      );
      try {
        const result = await updateEarningMcpController.processRequest();
        //return UpdateEarningMcpController.getOutputSchema().parse(result);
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
