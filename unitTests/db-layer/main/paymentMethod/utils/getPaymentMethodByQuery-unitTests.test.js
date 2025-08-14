const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getPaymentMethodByQuery module", () => {
  let sandbox;
  let getPaymentMethodByQuery;
  let PaymentMethodStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test PaymentMethod",
    getData: () => ({ id: fakeId, name: "Test PaymentMethod" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getPaymentMethodByQuery = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/getPaymentMethodByQuery",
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
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getPaymentMethodByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getPaymentMethodByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test PaymentMethod" });
      sinon.assert.calledOnce(PaymentMethodStub.findOne);
      sinon.assert.calledWith(PaymentMethodStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      PaymentMethodStub.findOne.resolves(null);

      const result = await getPaymentMethodByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(PaymentMethodStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getPaymentMethodByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getPaymentMethodByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      PaymentMethodStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getPaymentMethodByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      PaymentMethodStub.findOne.resolves({ getData: () => undefined });

      const result = await getPaymentMethodByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
