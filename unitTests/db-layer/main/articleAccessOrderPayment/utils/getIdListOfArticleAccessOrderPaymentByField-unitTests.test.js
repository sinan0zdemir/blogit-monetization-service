const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfArticleAccessOrderPaymentByField module", () => {
  let sandbox;
  let getIdListOfArticleAccessOrderPaymentByField;
  let ArticleAccessOrderPaymentStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      ownerId: "example-type",
    };

    getIdListOfArticleAccessOrderPaymentByField = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/getIdListOfArticleAccessOrderPaymentByField",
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

  describe("getIdListOfArticleAccessOrderPaymentByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      ArticleAccessOrderPaymentStub["ownerId"] = "string";
      const result = await getIdListOfArticleAccessOrderPaymentByField(
        "ownerId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      ArticleAccessOrderPaymentStub["ownerId"] = "string";
      const result = await getIdListOfArticleAccessOrderPaymentByField(
        "ownerId",
        "val",
        true,
      );
      const call = ArticleAccessOrderPaymentStub.findAll.getCall(0);
      expect(call.args[0].where["ownerId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfArticleAccessOrderPaymentByField(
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
      ArticleAccessOrderPaymentStub["ownerId"] = 123; // expects number

      try {
        await getIdListOfArticleAccessOrderPaymentByField(
          "ownerId",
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
      ArticleAccessOrderPaymentStub.findAll.resolves([]);
      ArticleAccessOrderPaymentStub["ownerId"] = "string";

      try {
        await getIdListOfArticleAccessOrderPaymentByField(
          "ownerId",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "ArticleAccessOrderPayment with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      ArticleAccessOrderPaymentStub.findAll.rejects(new Error("query failed"));
      ArticleAccessOrderPaymentStub["ownerId"] = "string";

      try {
        await getIdListOfArticleAccessOrderPaymentByField(
          "ownerId",
          "test",
          false,
        );
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
