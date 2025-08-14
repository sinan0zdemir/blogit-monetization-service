const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getArticleAccessOrderPaymentByQuery module", () => {
  let sandbox;
  let getArticleAccessOrderPaymentByQuery;
  let ArticleAccessOrderPaymentStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test ArticleAccessOrderPayment",
    getData: () => ({ id: fakeId, name: "Test ArticleAccessOrderPayment" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getArticleAccessOrderPaymentByQuery = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/getArticleAccessOrderPaymentByQuery",
      {
        models: { ArticleAccessOrderPayment: ArticleAccessOrderPaymentStub },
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

  describe("getArticleAccessOrderPaymentByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getArticleAccessOrderPaymentByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test ArticleAccessOrderPayment",
      });
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findOne);
      sinon.assert.calledWith(ArticleAccessOrderPaymentStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves(null);

      const result = await getArticleAccessOrderPaymentByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getArticleAccessOrderPaymentByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getArticleAccessOrderPaymentByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      ArticleAccessOrderPaymentStub.findOne.rejects(
        new Error("findOne failed"),
      );

      try {
        await getArticleAccessOrderPaymentByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves({
        getData: () => undefined,
      });

      const result = await getArticleAccessOrderPaymentByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
