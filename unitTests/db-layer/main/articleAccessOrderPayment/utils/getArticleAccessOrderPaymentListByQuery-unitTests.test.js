const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getArticleAccessOrderPaymentListByQuery module", () => {
  let sandbox;
  let getArticleAccessOrderPaymentListByQuery;
  let ArticleAccessOrderPaymentStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getArticleAccessOrderPaymentListByQuery = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/getArticleAccessOrderPaymentListByQuery",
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

  describe("getArticleAccessOrderPaymentListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getArticleAccessOrderPaymentListByQuery({
        isActive: true,
      });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findAll);
      sinon.assert.calledWithMatch(ArticleAccessOrderPaymentStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      ArticleAccessOrderPaymentStub.findAll.resolves(null);

      const result = await getArticleAccessOrderPaymentListByQuery({
        active: false,
      });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      ArticleAccessOrderPaymentStub.findAll.resolves([]);

      const result = await getArticleAccessOrderPaymentListByQuery({
        clientId: "xyz",
      });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      ArticleAccessOrderPaymentStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getArticleAccessOrderPaymentListByQuery({
        active: true,
      });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getArticleAccessOrderPaymentListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getArticleAccessOrderPaymentListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      ArticleAccessOrderPaymentStub.findAll.rejects(
        new Error("findAll failed"),
      );

      try {
        await getArticleAccessOrderPaymentListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
