const CheckoutManager = require("./CheckoutManager");

const {
  getArticleAccessOrderPaymentByOrderId,
  createArticleAccessOrderPayment,
  updateArticleAccessOrderPaymentById,
} = require("dbLayer");

class ArticleAccessOrderCheckout extends CheckoutManager {
  constructor(name, apiManager) {
    super(name, apiManager);
  }

  async getPaymentTicket(orderId) {
    return await getArticleAccessOrderPaymentByOrderId(orderId);
  }

  async upsertPaymentTicket(
    ticketId,
    orderId,
    paymentId,
    paymentStatus,
    statusLiteral,
    redirectUrl,
  ) {
    return ticketId
      ? await updateArticleAccessOrderPaymentById(ticketId, {
          paymentId,
          paymentStatus,
          statusLiteral,
          redirectUrl,
        })
      : await createArticleAccessOrderPayment({
          ownerId: this.session?._USERID,
          orderId,
          paymentId,
          paymentStatus,
          statusLiteral,
          redirectUrl,
        });
  }
}

module.exports = ArticleAccessOrderCheckout;
