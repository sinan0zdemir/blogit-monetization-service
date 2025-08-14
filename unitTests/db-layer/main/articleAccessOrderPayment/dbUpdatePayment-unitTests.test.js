const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbUpdatePaymentCommand is exported from main code

describe("DbUpdatePaymentCommand", () => {
  let DbUpdatePaymentCommand, dbUpdatePayment;
  let sandbox,
    getArticleAccessOrderPaymentByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    getArticleAccessOrderPaymentByIdStub = sandbox
      .stub()
      .resolves({ id: 99, name: "Updated articleAccessOrderPayment" });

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

    ({ DbUpdatePaymentCommand, dbUpdatePayment } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrderPayment/dbUpdatePayment",
      {
        "./utils/getArticleAccessOrderPaymentById":
          getArticleAccessOrderPaymentByIdStub,
        "./query-cache-classes": {
          ArticleAccessOrderPaymentQueryCacheInvalidator: sandbox.stub(),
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
      const cmd = new DbUpdatePaymentCommand({
        ArticleAccessOrderPaymentId: 1,
      });
      expect(cmd.commandName).to.equal("dbUpdatePayment");
      expect(cmd.objectName).to.equal("articleAccessOrderPayment");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.isBulk).to.be.false;
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer with dbData.id", async () => {
      const cmd = new DbUpdatePaymentCommand({
        session: "s",
        requestId: "r",
      });

      cmd.dbData = { id: 101 };
      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getArticleAccessOrderPaymentByIdStub, 101);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().indexData, {
        id: 99,
        name: "Updated articleAccessOrderPayment",
      });
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbUpdatePaymentCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });
    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbUpdatePaymentCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbUpdatePayment", () => {
    it("should execute update successfully", async () => {
      const result = await dbUpdatePayment({
        articleAccessOrderPaymentId: 99,
        session: "abc",
        requestId: "xyz",
      });

      expect(result).to.deep.equal({ id: 99 });
    });
  });
});
