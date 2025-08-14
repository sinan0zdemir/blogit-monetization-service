const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfArticleAccessOrderByField module", () => {
  let sandbox;
  let getIdListOfArticleAccessOrderByField;
  let ArticleAccessOrderStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      userId: "example-type",
    };

    getIdListOfArticleAccessOrderByField = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/getIdListOfArticleAccessOrderByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfArticleAccessOrderByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      ArticleAccessOrderStub["userId"] = "string";
      const result = await getIdListOfArticleAccessOrderByField(
        "userId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(ArticleAccessOrderStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      ArticleAccessOrderStub["userId"] = "string";
      const result = await getIdListOfArticleAccessOrderByField(
        "userId",
        "val",
        true,
      );
      const call = ArticleAccessOrderStub.findAll.getCall(0);
      expect(call.args[0].where["userId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfArticleAccessOrderByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      ArticleAccessOrderStub["userId"] = 123; // expects number

      try {
        await getIdListOfArticleAccessOrderByField(
          "userId",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      ArticleAccessOrderStub.findAll.resolves([]);
      ArticleAccessOrderStub["userId"] = "string";

      try {
        await getIdListOfArticleAccessOrderByField("userId", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "ArticleAccessOrder with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      ArticleAccessOrderStub.findAll.rejects(new Error("query failed"));
      ArticleAccessOrderStub["userId"] = "string";

      try {
        await getIdListOfArticleAccessOrderByField("userId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
