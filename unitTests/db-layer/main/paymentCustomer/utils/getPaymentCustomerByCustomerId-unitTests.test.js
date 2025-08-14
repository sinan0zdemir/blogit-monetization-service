const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getPaymentCustomerByCustomerId module", () => {
  let sandbox;
  let getPaymentCustomerByCustomerId;
  let PaymentCustomerStub;

  const mockData = { id: "123", name: "Test PaymentCustomer" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
      findOne: sandbox.stub().resolves({
        getData: () => mockData,
      }),
    };

    getPaymentCustomerByCustomerId = proxyquire(
      "../../../../../src/db-layer/main/PaymentCustomer/utils/getPaymentCustomerByCustomerId",
      {
        models: { PaymentCustomer: PaymentCustomerStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
        },
        sequelize: { Op: require("sequelize").Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getPaymentCustomerByCustomerId", () => {
    it("should return getData() if paymentCustomer is found", async () => {
      const result = await getPaymentCustomerByCustomerId("some-key");
      expect(result).to.deep.equal(mockData);
      sinon.assert.calledOnce(PaymentCustomerStub.findOne);
      sinon.assert.calledWithMatch(PaymentCustomerStub.findOne, {
        where: { customerId: "some-key" },
      });
    });

    it("should return null if paymentCustomer is not found", async () => {
      PaymentCustomerStub.findOne.resolves(null);
      const result = await getPaymentCustomerByCustomerId("missing-key");
      expect(result).to.equal(null);
    });

    it("should return undefined if getData returns undefined", async () => {
      PaymentCustomerStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentCustomerByCustomerId("key");
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError if findOne throws", async () => {
      PaymentCustomerStub.findOne.rejects(new Error("db failure"));

      try {
        await getPaymentCustomerByCustomerId("key");
        throw new Error("Expected to throw");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerByCustomerId",
        );
        expect(err.details.message).to.equal("db failure");
      }
    });
  });
});
