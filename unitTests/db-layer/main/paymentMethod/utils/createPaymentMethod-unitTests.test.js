const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createPaymentMethod module", () => {
  let sandbox;
  let createPaymentMethod;
  let PaymentMethodStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    paymentMethodId: "paymentMethodId_val",
    userId: "userId_val",
    customerId: "customerId_val",
    platform: "platform_val",
    cardInfo: "cardInfo_val",
  };
  const mockCreatedPaymentMethod = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
      create: sandbox.stub().resolves(mockCreatedPaymentMethod),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createPaymentMethod = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/createPaymentMethod",
      {
        models: { PaymentMethod: PaymentMethodStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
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
          newUUID: newUUIDStub,
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  const getValidInput = (overrides = {}) => ({
    ...baseValidInput,
    ...overrides,
  });

  describe("createPaymentMethod", () => {
    it("should create PaymentMethod and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createPaymentMethod(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(PaymentMethodStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if PaymentMethod.create fails", async () => {
      PaymentMethodStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createPaymentMethod(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenCreatingPaymentMethod");
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createPaymentMethod(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createPaymentMethod(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        PaymentMethodStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createPaymentMethod(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createPaymentMethod(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        PaymentMethodStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["paymentMethodId"];
      try {
        await createPaymentMethod(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include(
          'Field "paymentMethodId" is required',
        );
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with paymentMethod data", async () => {
      const input = getValidInput();
      await createPaymentMethod(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createPaymentMethod(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenCreatingPaymentMethod");
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
