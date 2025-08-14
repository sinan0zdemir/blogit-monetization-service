const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("createArticleAccessOrder module", () => {
  let sandbox;
  let createArticleAccessOrder;
  let ArticleAccessOrderStub, ElasticIndexerStub, newUUIDStub;

  const fakeId = "uuid-123";
  const baseValidInput = {
    userId: "userId_val",
    articleId: "articleId_val",
    price: "price_val",
    currency: "currency_val",
    status: "status_val",
  };
  const mockCreatedArticleAccessOrder = {
    getData: () => ({ id: fakeId, ...baseValidInput }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      create: sandbox.stub().resolves(mockCreatedArticleAccessOrder),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    newUUIDStub = sandbox.stub().returns(fakeId);

    createArticleAccessOrder = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/createArticleAccessOrder",
      {
        models: { ArticleAccessOrder: ArticleAccessOrderStub },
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

  describe("createArticleAccessOrder", () => {
    it("should create ArticleAccessOrder and index to elastic if valid data", async () => {
      const input = getValidInput();
      const result = await createArticleAccessOrder(input);

      expect(result).to.deep.equal({ id: fakeId, ...baseValidInput });
      sinon.assert.calledOnce(ArticleAccessOrderStub.create);
      sinon.assert.calledOnce(ElasticIndexerStub);
    });

    it("should throw HttpServerError if ArticleAccessOrder.create fails", async () => {
      ArticleAccessOrderStub.create.rejects(new Error("DB error"));
      const input = getValidInput();

      try {
        await createArticleAccessOrder(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingArticleAccessOrder",
        );
        expect(err.details.message).to.equal("DB error");
      }
    });
  });

  describe("validateData", () => {
    it("should generate new UUID if id is not provided", async () => {
      const input = getValidInput();
      delete input.id;
      await createArticleAccessOrder(input);
      sinon.assert.calledOnce(newUUIDStub);
    });

    it("should use provided id if present", async () => {
      const input = getValidInput({ id: "existing-id" });
      await createArticleAccessOrder(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ArticleAccessOrderStub.create,
        sinon.match({ id: "existing-id" }),
      );
    });

    it("should not throw if requiredFields is satisfied", async () => {
      const input = getValidInput();
      await createArticleAccessOrder(input);
    });

    it("should not overwrite id if already present", async () => {
      const input = getValidInput({ id: "custom-id" });
      await createArticleAccessOrder(input);
      sinon.assert.notCalled(newUUIDStub);
      sinon.assert.calledWith(
        ArticleAccessOrderStub.create,
        sinon.match({ id: "custom-id" }),
      );
    });

    it("should throw BadRequestError if required field is missing", async () => {
      const input = getValidInput();
      delete input["userId"];
      try {
        await createArticleAccessOrder(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include('Field "userId" is required');
      }
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with articleAccessOrder data", async () => {
      const input = getValidInput();
      await createArticleAccessOrder(input);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw HttpServerError if ElasticIndexer.indexData fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("Elastic error"));
      const input = getValidInput();

      try {
        await createArticleAccessOrder(input);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenCreatingArticleAccessOrder",
        );
        expect(err.details.message).to.equal("Elastic error");
      }
    });
  });
});
