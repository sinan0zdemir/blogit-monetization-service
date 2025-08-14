const { GetArticleAccessOrderManager } = require("managers");
const { z } = require("zod");

const MonetizationMcpController = require("../../MonetizationServiceMcpController");

class GetArticleAccessOrderMcpController extends MonetizationMcpController {
  constructor(params) {
    super("getArticleAccessOrder", "getarticleaccessorder", params);
    this.dataName = "articleAccessOrder";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetArticleAccessOrderManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        articleAccessOrder: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            userId: z
              .string()
              .uuid()
              .describe("ID of the user purchasing access to the article."),
            articleId: z
              .string()
              .uuid()
              .describe(
                "ID of the article being purchased (premium/pay-to-read).",
              ),
            price: z
              .number()
              .describe(
                "Amount charged for premium article access at time of order.",
              ),
            currency: z
              .string()
              .max(255)
              .describe("Currency code for transaction (e.g. usd, eur)."),
            status: z
              .enum(["created", "started", "canceled", "failed", "paid"])
              .describe(
                "Payment/order status for the access purchase (0=created, 1=started, 2=canceled, 3=failed, 4=paid).",
              ),
            statusUpdateDate: z
              .string()
              .optional()
              .nullable()
              .describe(
                "Datetime when order/payment status last updated (for Stripe).",
              ),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents a single user's purchase/access of a premium/pay-to-read article. Tracks payment, status, and Stripe order data. Triggers Stripe payment flow.",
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
      articleAccessOrderId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that is queried",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "getArticleAccessOrder",
    description: "Get a single article access order by ID.",
    parameters: GetArticleAccessOrderMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getArticleAccessOrderMcpController =
        new GetArticleAccessOrderMcpController(mcpParams);
      try {
        const result =
          await getArticleAccessOrderMcpController.processRequest();
        //return GetArticleAccessOrderMcpController.getOutputSchema().parse(result);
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
