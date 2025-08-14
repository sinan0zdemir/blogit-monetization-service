const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getArticleAccessOrderById module", () => {
  let sandbox;
  let getArticleAccessOrderById;
  let ArticleAccessOrderStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ArticleAccessOrder" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getArticleAccessOrderById = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/getArticleAccessOrderById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getArticleAccessOrderById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getArticleAccessOrderById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ArticleAccessOrderStub.findOne);
      sinon.assert.calledWith(
        ArticleAccessOrderStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getArticleAccessOrderById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ArticleAccessOrderStub.findAll);
      sinon.assert.calledWithMatch(ArticleAccessOrderStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      ArticleAccessOrderStub.findOne.resolves(null);
      const result = await getArticleAccessOrderById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      ArticleAccessOrderStub.findAll.resolves([]);
      const result = await getArticleAccessOrderById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      ArticleAccessOrderStub.findOne.rejects(new Error("DB failure"));
      try {
        await getArticleAccessOrderById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      ArticleAccessOrderStub.findAll.rejects(new Error("array failure"));
      try {
        await getArticleAccessOrderById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      ArticleAccessOrderStub.findOne.resolves({ getData: () => undefined });
      const result = await getArticleAccessOrderById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      ArticleAccessOrderStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getArticleAccessOrderById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
