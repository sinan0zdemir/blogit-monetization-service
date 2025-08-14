const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getArticleAccessOrderPaymentById module", () => {
  let sandbox;
  let getArticleAccessOrderPaymentById;
  let ArticleAccessOrderPaymentStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test ArticleAccessOrderPayment" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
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

    getArticleAccessOrderPaymentById = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/getArticleAccessOrderPaymentById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getArticleAccessOrderPaymentById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getArticleAccessOrderPaymentById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findOne);
      sinon.assert.calledWith(
        ArticleAccessOrderPaymentStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getArticleAccessOrderPaymentById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findAll);
      sinon.assert.calledWithMatch(ArticleAccessOrderPaymentStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves(null);
      const result = await getArticleAccessOrderPaymentById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      ArticleAccessOrderPaymentStub.findAll.resolves([]);
      const result = await getArticleAccessOrderPaymentById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      ArticleAccessOrderPaymentStub.findOne.rejects(new Error("DB failure"));
      try {
        await getArticleAccessOrderPaymentById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      ArticleAccessOrderPaymentStub.findAll.rejects(new Error("array failure"));
      try {
        await getArticleAccessOrderPaymentById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves({
        getData: () => undefined,
      });
      const result = await getArticleAccessOrderPaymentById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      ArticleAccessOrderPaymentStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getArticleAccessOrderPaymentById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
