const { ServicePublisher } = require("serviceCommon");

// ArticleAccessOrder Event Publisher Classes

// Publisher class for createArticleAccessOrder route
const { ArticleaccessorderCreatedTopic } = require("./topics");
class ArticleaccessorderCreatedPublisher extends ServicePublisher {
  constructor(articleaccessorder, session, requestId) {
    super(
      ArticleaccessorderCreatedTopic,
      articleaccessorder,
      session,
      requestId,
    );
  }

  static async Publish(articleaccessorder, session, requestId) {
    const _publisher = new ArticleaccessorderCreatedPublisher(
      articleaccessorder,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for updateArticleAccessOrder route
const { ArticleaccessorderUpdatedTopic } = require("./topics");
class ArticleaccessorderUpdatedPublisher extends ServicePublisher {
  constructor(articleaccessorder, session, requestId) {
    super(
      ArticleaccessorderUpdatedTopic,
      articleaccessorder,
      session,
      requestId,
    );
  }

  static async Publish(articleaccessorder, session, requestId) {
    const _publisher = new ArticleaccessorderUpdatedPublisher(
      articleaccessorder,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for checkoutstartArticleAccessOrder route
const { ArticleaccessorderCheckoutstartkedTopic } = require("./topics");
class ArticleaccessorderCheckoutstartkedPublisher extends ServicePublisher {
  constructor(articleaccessorder, session, requestId) {
    super(
      ArticleaccessorderCheckoutstartkedTopic,
      articleaccessorder,
      session,
      requestId,
    );
  }

  static async Publish(articleaccessorder, session, requestId) {
    const _publisher = new ArticleaccessorderCheckoutstartkedPublisher(
      articleaccessorder,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for checkoutcompleteArticleAccessOrder route
const { ArticleaccessorderCheckoutcompletedTopic } = require("./topics");
class ArticleaccessorderCheckoutcompletedPublisher extends ServicePublisher {
  constructor(articleaccessorder, session, requestId) {
    super(
      ArticleaccessorderCheckoutcompletedTopic,
      articleaccessorder,
      session,
      requestId,
    );
  }

  static async Publish(articleaccessorder, session, requestId) {
    const _publisher = new ArticleaccessorderCheckoutcompletedPublisher(
      articleaccessorder,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for checkoutrefreshArticleAccessOrder route
const { ArticleaccessorderCheckoutrefreshkedTopic } = require("./topics");
class ArticleaccessorderCheckoutrefreshkedPublisher extends ServicePublisher {
  constructor(articleaccessorder, session, requestId) {
    super(
      ArticleaccessorderCheckoutrefreshkedTopic,
      articleaccessorder,
      session,
      requestId,
    );
  }

  static async Publish(articleaccessorder, session, requestId) {
    const _publisher = new ArticleaccessorderCheckoutrefreshkedPublisher(
      articleaccessorder,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Earning Event Publisher Classes

// Publisher class for createEarning route
const { EarningCreatedTopic } = require("./topics");
class EarningCreatedPublisher extends ServicePublisher {
  constructor(earning, session, requestId) {
    super(EarningCreatedTopic, earning, session, requestId);
  }

  static async Publish(earning, session, requestId) {
    const _publisher = new EarningCreatedPublisher(earning, session, requestId);
    await _publisher.publish();
  }
}

// Publisher class for updateEarning route
const { EarningUpdatedTopic } = require("./topics");
class EarningUpdatedPublisher extends ServicePublisher {
  constructor(earning, session, requestId) {
    super(EarningUpdatedTopic, earning, session, requestId);
  }

  static async Publish(earning, session, requestId) {
    const _publisher = new EarningUpdatedPublisher(earning, session, requestId);
    await _publisher.publish();
  }
}

// Payout Event Publisher Classes

// Publisher class for createPayout route
const { PayoutCreatedTopic } = require("./topics");
class PayoutCreatedPublisher extends ServicePublisher {
  constructor(payout, session, requestId) {
    super(PayoutCreatedTopic, payout, session, requestId);
  }

  static async Publish(payout, session, requestId) {
    const _publisher = new PayoutCreatedPublisher(payout, session, requestId);
    await _publisher.publish();
  }
}

// Publisher class for updatePayout route
const { PayoutUpdatedTopic } = require("./topics");
class PayoutUpdatedPublisher extends ServicePublisher {
  constructor(payout, session, requestId) {
    super(PayoutUpdatedTopic, payout, session, requestId);
  }

  static async Publish(payout, session, requestId) {
    const _publisher = new PayoutUpdatedPublisher(payout, session, requestId);
    await _publisher.publish();
  }
}

// MonetizationLedger Event Publisher Classes

// Publisher class for createMonetizationLedger route
const { MonetizationledgerCreatedTopic } = require("./topics");
class MonetizationledgerCreatedPublisher extends ServicePublisher {
  constructor(monetizationledger, session, requestId) {
    super(
      MonetizationledgerCreatedTopic,
      monetizationledger,
      session,
      requestId,
    );
  }

  static async Publish(monetizationledger, session, requestId) {
    const _publisher = new MonetizationledgerCreatedPublisher(
      monetizationledger,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// ArticleAccessOrderPayment Event Publisher Classes

// Publisher class for getPayment route
const { PaymentRetrivedTopic } = require("./topics");
class PaymentRetrivedPublisher extends ServicePublisher {
  constructor(payment, session, requestId) {
    super(PaymentRetrivedTopic, payment, session, requestId);
  }

  static async Publish(payment, session, requestId) {
    const _publisher = new PaymentRetrivedPublisher(
      payment,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for getPaymentByOrderId route
const { PaymentbyorderidRetrivedTopic } = require("./topics");
class PaymentbyorderidRetrivedPublisher extends ServicePublisher {
  constructor(paymentbyorderid, session, requestId) {
    super(PaymentbyorderidRetrivedTopic, paymentbyorderid, session, requestId);
  }

  static async Publish(paymentbyorderid, session, requestId) {
    const _publisher = new PaymentbyorderidRetrivedPublisher(
      paymentbyorderid,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for getPaymentByPaymentId route
const { PaymentbypaymentidRetrivedTopic } = require("./topics");
class PaymentbypaymentidRetrivedPublisher extends ServicePublisher {
  constructor(paymentbypaymentid, session, requestId) {
    super(
      PaymentbypaymentidRetrivedTopic,
      paymentbypaymentid,
      session,
      requestId,
    );
  }

  static async Publish(paymentbypaymentid, session, requestId) {
    const _publisher = new PaymentbypaymentidRetrivedPublisher(
      paymentbypaymentid,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for createPayment route
const { PaymentCreatedTopic } = require("./topics");
class PaymentCreatedPublisher extends ServicePublisher {
  constructor(payment, session, requestId) {
    super(PaymentCreatedTopic, payment, session, requestId);
  }

  static async Publish(payment, session, requestId) {
    const _publisher = new PaymentCreatedPublisher(payment, session, requestId);
    await _publisher.publish();
  }
}

// Publisher class for updatePayment route
const { PaymentUpdatedTopic } = require("./topics");
class PaymentUpdatedPublisher extends ServicePublisher {
  constructor(payment, session, requestId) {
    super(PaymentUpdatedTopic, payment, session, requestId);
  }

  static async Publish(payment, session, requestId) {
    const _publisher = new PaymentUpdatedPublisher(payment, session, requestId);
    await _publisher.publish();
  }
}

// Publisher class for listPayments route
const { PaymentsListedTopic } = require("./topics");
class PaymentsListedPublisher extends ServicePublisher {
  constructor(payments, session, requestId) {
    super(PaymentsListedTopic, payments, session, requestId);
  }

  static async Publish(payments, session, requestId) {
    const _publisher = new PaymentsListedPublisher(
      payments,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for deletePayment route
const { PaymentDeletedTopic } = require("./topics");
class PaymentDeletedPublisher extends ServicePublisher {
  constructor(payment, session, requestId) {
    super(PaymentDeletedTopic, payment, session, requestId);
  }

  static async Publish(payment, session, requestId) {
    const _publisher = new PaymentDeletedPublisher(payment, session, requestId);
    await _publisher.publish();
  }
}

// PaymentCustomer Event Publisher Classes

// Publisher class for getCustomerByUserId route
const { CustomerbyuseridRetrivedTopic } = require("./topics");
class CustomerbyuseridRetrivedPublisher extends ServicePublisher {
  constructor(customerbyuserid, session, requestId) {
    super(CustomerbyuseridRetrivedTopic, customerbyuserid, session, requestId);
  }

  static async Publish(customerbyuserid, session, requestId) {
    const _publisher = new CustomerbyuseridRetrivedPublisher(
      customerbyuserid,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// Publisher class for listCustomers route
const { CustomersListedTopic } = require("./topics");
class CustomersListedPublisher extends ServicePublisher {
  constructor(customers, session, requestId) {
    super(CustomersListedTopic, customers, session, requestId);
  }

  static async Publish(customers, session, requestId) {
    const _publisher = new CustomersListedPublisher(
      customers,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

// PaymentMethod Event Publisher Classes

// Publisher class for listethods route
const { ListethodsDoneTopic } = require("./topics");
class ListethodsDonePublisher extends ServicePublisher {
  constructor(listethods, session, requestId) {
    super(ListethodsDoneTopic, listethods, session, requestId);
  }

  static async Publish(listethods, session, requestId) {
    const _publisher = new ListethodsDonePublisher(
      listethods,
      session,
      requestId,
    );
    await _publisher.publish();
  }
}

module.exports = {
  ArticleaccessorderCreatedPublisher,
  ArticleaccessorderUpdatedPublisher,
  ArticleaccessorderCheckoutstartkedPublisher,
  ArticleaccessorderCheckoutcompletedPublisher,
  ArticleaccessorderCheckoutrefreshkedPublisher,
  EarningCreatedPublisher,
  EarningUpdatedPublisher,
  PayoutCreatedPublisher,
  PayoutUpdatedPublisher,
  MonetizationledgerCreatedPublisher,
  PaymentRetrivedPublisher,
  PaymentbyorderidRetrivedPublisher,
  PaymentbypaymentidRetrivedPublisher,
  PaymentCreatedPublisher,
  PaymentUpdatedPublisher,
  PaymentsListedPublisher,
  PaymentDeletedPublisher,
  CustomerbyuseridRetrivedPublisher,
  CustomersListedPublisher,
  ListethodsDonePublisher,
};
