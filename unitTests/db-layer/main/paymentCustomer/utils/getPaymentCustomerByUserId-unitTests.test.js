const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getPaymentCustomerByUserId module", () => {
  let sandbox;
  let getPaymentCustomerByUserId;
  let PaymentCustomerStub;

  const mockData = { id: "123", name: "Test PaymentCustomer" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
      findOne: sandbox.stub().resolves({
        getData: () => mockData,
      }),
    };

    getPaymentCustomerByUserId = proxyquire(
      "../../../../../src/db-layer/main/PaymentCustomer/utils/getPaymentCustomerByUserId",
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

  describe("getPaymentCustomerByUserId", () => {
    it("should return getData() if paymentCustomer is found", async () => {
      const result = await getPaymentCustomerByUserId("some-key");
      expect(result).to.deep.equal(mockData);
      sinon.assert.calledOnce(PaymentCustomerStub.findOne);
      sinon.assert.calledWithMatch(PaymentCustomerStub.findOne, {
        where: { userId: "some-key" },
      });
    });

    it("should return null if paymentCustomer is not found", async () => {
      PaymentCustomerStub.findOne.resolves(null);
      const result = await getPaymentCustomerByUserId("missing-key");
      expect(result).to.equal(null);
    });

    it("should return undefined if getData returns undefined", async () => {
      PaymentCustomerStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentCustomerByUserId("key");
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError if findOne throws", async () => {
      PaymentCustomerStub.findOne.rejects(new Error("db failure"));

      try {
        await getPaymentCustomerByUserId("key");
        throw new Error("Expected to throw");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerByUserId",
        );
        expect(err.details.message).to.equal("db failure");
      }
    });
  });
});
