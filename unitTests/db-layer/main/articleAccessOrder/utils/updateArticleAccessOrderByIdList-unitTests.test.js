const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("updateArticleAccessOrderByIdList module", () => {
  let sandbox;
  let updateArticleAccessOrderByIdList;
  let ArticleAccessOrderStub;

  const fakeIdList = ["id1", "id2"];
  const fakeUpdatedRows = [
    { id: "id1", name: "Updated 1" },
    { id: "id2", name: "Updated 2" },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      update: sandbox.stub().resolves([2, fakeUpdatedRows]),
    };

    updateArticleAccessOrderByIdList = proxyquire(
      "../../../../../src/db-layer/main/ArticleAccessOrder/utils/updateArticleAccessOrderByIdList",
      {
        models: { ArticleAccessOrder: ArticleAccessOrderStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(message, details) {
              super(message);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          hexaLogger: { insertError: sandbox.stub() },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("updateArticleAccessOrderByIdList", () => {
    it("should return list of updated IDs if update is successful", async () => {
      const result = await updateArticleAccessOrderByIdList(fakeIdList, {
        name: "Updated",
      });

      expect(result).to.deep.equal(["id1", "id2"]);
      sinon.assert.calledOnce(ArticleAccessOrderStub.update);
      const args = ArticleAccessOrderStub.update.getCall(0).args;
      expect(args[0]).to.deep.equal({ name: "Updated" });
      expect(args[1]).to.deep.equal({
        where: { id: { [Op.in]: fakeIdList }, isActive: true },
        returning: true,
      });
    });

    it("should return empty list if update returns no rows", async () => {
      ArticleAccessOrderStub.update.resolves([0, []]);

      const result = await updateArticleAccessOrderByIdList(["id99"], {
        status: "inactive",
      });

      expect(result).to.deep.equal([]);
    });

    it("should return list with one id if only one record updated", async () => {
      ArticleAccessOrderStub.update.resolves([1, [{ id: "id1" }]]);

      const result = await updateArticleAccessOrderByIdList(["id1"], {
        active: false,
      });

      expect(result).to.deep.equal(["id1"]);
    });

    it("should throw HttpServerError if model update fails", async () => {
      ArticleAccessOrderStub.update.rejects(new Error("update failed"));

      try {
        await updateArticleAccessOrderByIdList(["id1"], { name: "err" });
        throw new Error("Expected error");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenUpdatingArticleAccessOrderByIdList",
        );
        expect(err.details.message).to.equal("update failed");
      }
    });

    it("should call update with empty dataClause", async () => {
      await updateArticleAccessOrderByIdList(["id1"], {});
      sinon.assert.calledOnce(ArticleAccessOrderStub.update);
    });
  });
});
