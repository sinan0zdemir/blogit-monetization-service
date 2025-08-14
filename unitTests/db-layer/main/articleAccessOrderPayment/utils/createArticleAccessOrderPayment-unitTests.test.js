const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createArticleAccessOrderPayment module", () => {
  let sandbox;
  let createArticleAccessOrderPayment;
  let ArticleAccessOrderPaymentStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    orderId: "orderId_val",
    paymentId: "paymentId_val",
    paymentStatus: "paymentStatus_val",
    statusLiteral: "statusLiteral_val",
  };
  const mockCreatedArticleAccessOrderPayment = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      create: sandbox.stub().resolves(mockCreatedArticleAccessOrderPayment),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createArticleAccessOrderPayment = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/createArticleAccessOrderPayment",
      {
        models: { ArticleAccessOrderPayment: ArticleAccessOrderPaymentStub },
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

  describe("createArticleAccessOrderPayment", () => {
    it("should create ArticleAccessOrderPayment and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createArticleAccessOrderPayment(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if ArticleAccessOrderPayment.create fails", async () => {
      ArticleAccessOrderPaymentStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createArticleAccessOrderPayment(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingArticleAccessOrderPayment",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createArticleAccessOrderPayment(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createArticleAccessOrderPayment(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ArticleAccessOrderPaymentStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createArticleAccessOrderPayment(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createArticleAccessOrderPayment(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ArticleAccessOrderPaymentStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["orderId"];
      try {
        await createArticleAccessOrderPayment(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include('Field "orderId" is required');
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with articleAccessOrderPayment data", async () => {
      const input = getValidInput();
      await createArticleAccessOrderPayment(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createArticleAccessOrderPayment(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingArticleAccessOrderPayment",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
