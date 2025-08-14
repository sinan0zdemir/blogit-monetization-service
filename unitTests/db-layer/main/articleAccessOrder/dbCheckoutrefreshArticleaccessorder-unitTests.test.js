const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCheckoutrefreshArticleaccessorderCommand is exported from main code

describe("DbCheckoutrefreshArticleaccessorderCommand", () => {
  let DbCheckoutrefreshArticleaccessorderCommand,
    dbCheckoutrefreshArticleaccessorder;
  let sandbox,
    getArticleAccessOrderByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getArticleAccessOrderByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated articleAccessOrder" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: input.id || 99 };
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({
      DbCheckoutrefreshArticleaccessorderCommand,
      dbCheckoutrefreshArticleaccessorder,
    } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrder/dbCheckoutrefreshArticleaccessorder",
      {
        "./utils/getArticleAccessOrderById": getArticleAccessOrderByIdStub,
        "./query-cache-classes": {
          ArticleAccessOrderQueryCacheInvalidator: sandbox.stub(),
        },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        dbCommand: {
          DBUpdateSequelizeCommand: BaseCommandStub,
        },
        common: {
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        models: {
          User: {},
        },
      },
    ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should set command metadata correctly", () => {
      const cmd = new DbCheckoutrefreshArticleaccessorderCommand({
        ArticleAccessOrderId: 1,
      });
      expect(cmd.commandName).to.equal("dbCheckoutrefreshArticleaccessorder");
      expect(cmd.objectName).to.equal("articleAccessOrder");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbCheckoutrefreshArticleaccessorderCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getArticleAccessOrderByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated articleAccessOrder",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbCheckoutrefreshArticleaccessorderCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbCheckoutrefreshArticleaccessorderCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbCheckoutrefreshArticleaccessorder", () => {
    it("should execute update successfully", async () => {
      const result = await dbCheckoutrefreshArticleaccessorder({
        articleAccessOrderId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
