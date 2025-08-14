const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreatePaymentCommand is exported from main code
describe("DbCreatePaymentCommand", () => {
  let DbCreatePaymentCommand, dbCreatePayment;
  let sandbox,
    ArticleAccessOrderPaymentStub,
    ElasticIndexerStub,
    getArticleAccessOrderPaymentByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getArticleAccessOrderPaymentByIdStub = sandbox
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

    ({ DbCreatePaymentCommand, dbCreatePayment } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrderPayment/dbCreatePayment",
      {
        models: { ArticleAccessOrderPayment: ArticleAccessOrderPaymentStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getArticleAccessOrderPaymentById":
          getArticleAccessOrderPaymentByIdStub,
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
      const cmd = new DbCreatePaymentCommand({});
      expect(cmd.commandName).to.equal("dbCreatePayment");
      expect(cmd.objectName).to.equal("articleAccessOrderPayment");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-articleaccessorderpayment-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getArticleAccessOrderPaymentById and indexData", async () => {
      const cmd = new DbCreatePaymentCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getArticleAccessOrderPaymentByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing articleAccessOrderPayment if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockarticleAccessOrderPayment = { update: updateStub, getData: () => ({ id: 2 }) };

      ArticleAccessOrderPaymentStub.findOne = sandbox.stub().resolves(mockarticleAccessOrderPayment);
      ArticleAccessOrderPaymentStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          id: "id_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreatePaymentCommand(input);
      await cmd.runDbCommand();

      expect(input.articleAccessOrderPayment).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new articleAccessOrderPayment if no unique match is found", async () => {
      ArticleAccessOrderPaymentStub.findOne = sandbox.stub().resolves(null);
      ArticleAccessOrderPaymentStub.findByPk = sandbox.stub().resolves(null);
      ArticleAccessOrderPaymentStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          name: "name_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreatePaymentCommand(input);
      await cmd.runDbCommand();

      expect(input.articleAccessOrderPayment).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      ArticleAccessOrderPaymentStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreatePaymentCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreatePayment", () => {
    it("should execute successfully and return dbData", async () => {
      ArticleAccessOrderPaymentStub.create.resolves({
        getData: () => ({ id: 9 }),
      });

      const input = { dataClause: { name: "articleAccessOrderPayment" } };
      const result = await dbCreatePayment(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
