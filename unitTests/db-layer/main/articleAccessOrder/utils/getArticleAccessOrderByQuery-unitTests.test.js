const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getArticleAccessOrderByQuery module", () => {
  let sandbox;
  let getArticleAccessOrderByQuery;
  let ArticleAccessOrderStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test ArticleAccessOrder",
    getData: () => ({ id: fakeId, name: "Test ArticleAccessOrder" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getArticleAccessOrderByQuery = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/getArticleAccessOrderByQuery",
      {
        models: { ArticleAccessOrder: ArticleAccessOrderStub },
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

  describe("getArticleAccessOrderByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getArticleAccessOrderByQuery({ id: fakeId });

      expect(result).to.deep.equal({
        id: fakeId,
        name: "Test ArticleAccessOrder",
      });
      sinon.assert.calledOnce(ArticleAccessOrderStub.findOne);
      sinon.assert.calledWith(ArticleAccessOrderStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      ArticleAccessOrderStub.findOne.resolves(null);

      const result = await getArticleAccessOrderByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(ArticleAccessOrderStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getArticleAccessOrderByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getArticleAccessOrderByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      ArticleAccessOrderStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getArticleAccessOrderByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      ArticleAccessOrderStub.findOne.resolves({ getData: () => undefined });

      const result = await getArticleAccessOrderByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
