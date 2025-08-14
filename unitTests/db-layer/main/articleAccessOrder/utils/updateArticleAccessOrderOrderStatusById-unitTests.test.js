const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("updateArticleAccessOrderOrderStatusById module", () => {
  let sandbox;
  let updateArticleAccessOrderOrderStatusById;
  let ArticleAccessOrderStub, ElasticIndexerStub;
  const fakeId = "uuid-123";
  const fakeStatus = "paid";
  const fakeUpdatedData = { id: fakeId, status: fakeStatus };

  const mockDbDoc = { getData: () => fakeUpdatedData };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      findOne: sandbox.stub().resolves({ id: fakeId }),
      update: sandbox.stub().resolves([1, [mockDbDoc]]),
    };

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    updateArticleAccessOrderOrderStatusById = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/updateArticleAccessOrderOrderStatusById",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
          hexaLogger: { insertError: sandbox.stub() },
        },
        sequelize: { Op: require("sequelize").Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("updateArticleAccessOrderOrderStatusById", () => {
    it("should update status and index to elastic", async () => {
      const result = await updateArticleAccessOrderOrderStatusById(
        fakeId,
        fakeStatus,
      );

      expect(result).to.deep.equal(fakeUpdatedData);
      sinon.assert.calledOnce(ArticleAccessOrderStub.findOne);
      sinon.assert.calledOnce(ArticleAccessOrderStub.update);

      const updateArgs = ArticleAccessOrderStub.update.getCall(0).args[0];
      expect(updateArgs).to.have.property("status", fakeStatus);

      expect(updateArgs).to.have.property("statusUpdateDate").that.is.a("date");

      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });

    it("should throw NotFoundError if record not found before update", async () => {
      ArticleAccessOrderStub.findOne.resolves(null);
      try {
        await updateArticleAccessOrderOrderStatusById(fakeId, fakeStatus);
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          `Record with ID ${fakeId} not found`,
        );
      }
    });

    it("should throw NotFoundError if update returns no record", async () => {
      ArticleAccessOrderStub.update.resolves([0, []]);
      try {
        await updateArticleAccessOrderOrderStatusById(fakeId, fakeStatus);
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include("Record not found for update");
      }
    });

    it("should throw HttpServerError if findOne fails", async () => {
      ArticleAccessOrderStub.findOne.rejects(new Error("findOne error"));
      try {
        await updateArticleAccessOrderOrderStatusById(fakeId, fakeStatus);
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("findOne error");
      }
    });

    it("should throw HttpServerError if update fails", async () => {
      ArticleAccessOrderStub.update.rejects(new Error("update failed"));
      try {
        await updateArticleAccessOrderOrderStatusById(fakeId, fakeStatus);
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("update failed");
      }
    });

    it("should throw HttpServerError if indexing fails", async () => {
      ElasticIndexerStub().indexData.rejects(new Error("elastic error"));
      try {
        await updateArticleAccessOrderOrderStatusById(fakeId, fakeStatus);
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("elastic error");
      }
    });
  });
});
