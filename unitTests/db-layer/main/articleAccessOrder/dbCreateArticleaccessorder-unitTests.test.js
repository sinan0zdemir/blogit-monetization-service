const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateArticleaccessorderCommand is exported from main code
describe("DbCreateArticleaccessorderCommand", () => {
  let DbCreateArticleaccessorderCommand, dbCreateArticleaccessorder;
  let sandbox,
    ArticleAccessOrderStub,
    ElasticIndexerStub,
    getArticleAccessOrderByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getArticleAccessOrderByIdStub = sandbox
      .stub()
      .resolves({ id: 1, name: "Mock Client" });

    ElasticIndexerStub = sandbox.stub().returns({
      indexData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input) {
        this.input = input;
        this.dataClause = input.dataClause || {};
        this.session = input.session;
        this.requestId = input.requestId;
        this.dbData = { id: 9 };
      }

      async runDbCommand() {}
      async execute() {
        return this.dbData;
      }
      loadHookFunctions() {}
      createEntityCacher() {}
      normalizeSequalizeOps(w) {
        return w;
      }
      createQueryCacheInvalidator() {}
    };

    ({ DbCreateArticleaccessorderCommand, dbCreateArticleaccessorder } =
      proxyquire(
        "../../../../src/db-layer/main/articleAccessOrder/dbCreateArticleaccessorder",
        {
          models: { ArticleAccessOrder: ArticleAccessOrderStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getArticleAccessOrderById": getArticleAccessOrderByIdStub,
          dbCommand: { DBCreateSequelizeCommand: BaseCommandStub },
          "./query-cache-classes": {
            ClientQueryCacheInvalidator: sandbox.stub(),
          },
          common: {
            HttpServerError: class extends Error {
              constructor(msg, details) {
                super(msg);
                this.details = details;
              }
            },
          },
        },
      ));
  });

  afterEach(() => sandbox.restore());

  describe("constructor", () => {
    it("should assign initial properties", () => {
      const cmd = new DbCreateArticleaccessorderCommand({});
      expect(cmd.commandName).to.equal("dbCreateArticleaccessorder");
      expect(cmd.objectName).to.equal("articleAccessOrder");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-articleaccessorder-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getArticleAccessOrderById and indexData", async () => {
      const cmd = new DbCreateArticleaccessorderCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getArticleAccessOrderByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing articleAccessOrder if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockarticleAccessOrder = { update: updateStub, getData: () => ({ id: 2 }) };

      ArticleAccessOrderStub.findOne = sandbox.stub().resolves(mockarticleAccessOrder);
      ArticleAccessOrderStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateArticleaccessorderCommand(input);
      await cmd.runDbCommand();

      expect(input.articleAccessOrder).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new articleAccessOrder if no unique match is found", async () => {
      ArticleAccessOrderStub.findOne = sandbox.stub().resolves(null);
      ArticleAccessOrderStub.findByPk = sandbox.stub().resolves(null);
      ArticleAccessOrderStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          userId: "userId_value",
          
          articleId: "articleId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateArticleaccessorderCommand(input);
      await cmd.runDbCommand();

      expect(input.articleAccessOrder).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(ArticleAccessOrderStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      ArticleAccessOrderStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateArticleaccessorderCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateArticleaccessorder", () => {
    it("should execute successfully and return dbData", async () => {
      ArticleAccessOrderStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "articleAccessOrder" } };
      const result = await dbCreateArticleaccessorder(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
