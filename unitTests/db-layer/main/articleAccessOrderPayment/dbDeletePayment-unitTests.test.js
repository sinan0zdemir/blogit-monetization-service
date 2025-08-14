const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeletePaymentCommand is exported from main code

describe("DbDeletePaymentCommand", () => {
  let DbDeletePaymentCommand, dbDeletePayment;
  let sandbox,
    ArticleAccessOrderPaymentStub,
    getArticleAccessOrderPaymentByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {};

    getArticleAccessOrderPaymentByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.articleAccessOrderPaymentId || 123 };
        this.dbInstance = null;
      }

      loadHookFunctions() {}
      initOwnership() {}
      async execute() {
        await this.createQueryCacheInvalidator?.();
        await this.createDbInstance?.();
        await this.indexDataToElastic?.();
        return this.dbData;
      }
    };

    ({ DbDeletePaymentCommand, dbDeletePayment } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrderPayment/dbDeletePayment",
      {
        models: { ArticleAccessOrderPayment: ArticleAccessOrderPaymentStub },
        "./query-cache-classes": {
          ArticleAccessOrderPaymentQueryCacheInvalidator: sandbox.stub(),
        },
        "./utils/getArticleAccessOrderPaymentById":
          getArticleAccessOrderPaymentByIdStub,
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        dbCommand: {
          DBSoftDeleteSequelizeCommand: BaseCommandStub,
        },
        common: {
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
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
    it("should set command metadata correctly", () => {
      const cmd = new DbDeletePaymentCommand({});
      expect(cmd.commandName).to.equal("dbDeletePayment");
      expect(cmd.objectName).to.equal("articleAccessOrderPayment");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-articleaccessorderpayment-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeletePaymentCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeletePayment", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getArticleAccessOrderPaymentByIdStub.resolves(mockInstance);

      const input = {
        articleAccessOrderPaymentId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeletePayment(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
