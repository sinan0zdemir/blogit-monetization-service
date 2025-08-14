const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getArticleAccessOrderPaymentByOrderId module", () => {
  let sandbox;
  let getArticleAccessOrderPaymentByOrderId;
  let ArticleAccessOrderPaymentStub;

  const mockData = { id: "123", name: "Test ArticleAccessOrderPayment" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      findOne: sandbox.stub().resolves({
        getData: () => mockData,
      }),
    };

    getArticleAccessOrderPaymentByOrderId = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrderPayment/utils/getArticleAccessOrderPaymentByOrderId",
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
        sequelize: { Op: require("sequelize").Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getArticleAccessOrderPaymentByOrderId", () => {
    it("should return getData() if articleAccessOrderPayment is found", async () => {
      const result = await getArticleAccessOrderPaymentByOrderId("some-key");
      expect(result).to.deep.equal(mockData);
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.findOne);
      sinon.assert.calledWithMatch(ArticleAccessOrderPaymentStub.findOne, {
        where: { orderId: "some-key" },
      });
    });

    it("should return null if articleAccessOrderPayment is not found", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves(null);
      const result = await getArticleAccessOrderPaymentByOrderId("missing-key");
      expect(result).to.equal(null);
    });

    it("should return undefined if getData returns undefined", async () => {
      ArticleAccessOrderPaymentStub.findOne.resolves({
        getData: () => undefined,
      });
      const result = await getArticleAccessOrderPaymentByOrderId("key");
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError if findOne throws", async () => {
      ArticleAccessOrderPaymentStub.findOne.rejects(new Error("db failure"));

      try {
        await getArticleAccessOrderPaymentByOrderId("key");
        throw new Error("Expected to throw");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingArticleAccessOrderPaymentByOrderId",
        );
        expect(err.details.message).to.equal("db failure");
      }
    });
  });
});
