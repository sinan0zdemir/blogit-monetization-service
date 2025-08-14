const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getPaymentMethodByPaymentMethodId module", () => {
  let sandbox;
  let getPaymentMethodByPaymentMethodId;
  let PaymentMethodStub;

  const mockData = { id: "123", name: "Test PaymentMethod" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
      findOne: sandbox.stub().resolves({
        getData: () => mockData,
      }),
    };

    getPaymentMethodByPaymentMethodId = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/getPaymentMethodByPaymentMethodId",
      {
        models: { PaymentMethod: PaymentMethodStub },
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

  describe("getPaymentMethodByPaymentMethodId", () => {
    it("should return getData() if paymentMethod is found", async () => {
      const result = await getPaymentMethodByPaymentMethodId("some-key");
      expect(result).to.deep.equal(mockData);
      sinon.assert.calledOnce(PaymentMethodStub.findOne);
      sinon.assert.calledWithMatch(PaymentMethodStub.findOne, {
        where: { paymentMethodId: "some-key" },
      });
    });

    it("should return null if paymentMethod is not found", async () => {
      PaymentMethodStub.findOne.resolves(null);
      const result = await getPaymentMethodByPaymentMethodId("missing-key");
      expect(result).to.equal(null);
    });

    it("should return undefined if getData returns undefined", async () => {
      PaymentMethodStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentMethodByPaymentMethodId("key");
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError if findOne throws", async () => {
      PaymentMethodStub.findOne.rejects(new Error("db failure"));

      try {
        await getPaymentMethodByPaymentMethodId("key");
        throw new Error("Expected to throw");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodByPaymentMethodId",
        );
        expect(err.details.message).to.equal("db failure");
      }
    });
  });
});
