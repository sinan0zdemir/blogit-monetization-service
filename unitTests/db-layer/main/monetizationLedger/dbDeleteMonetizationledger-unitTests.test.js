const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbDeleteMonetizationledgerCommand is exported from main code

describe("DbDeleteMonetizationledgerCommand", () => {
  let DbDeleteMonetizationledgerCommand, dbDeleteMonetizationledger;
  let sandbox,
    MonetizationLedgerStub,
    getMonetizationLedgerByIdStub,
    ElasticIndexerStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {};

    getMonetizationLedgerByIdStub = sandbox.stub();

    ElasticIndexerStub = sandbox.stub().returns({
      deleteData: sandbox.stub().resolves(),
    });

    BaseCommandStub = class {
      constructor(input, model, instanceMode) {
        this.input = input;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.monetizationLedgerId || 123 };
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

    ({ DbDeleteMonetizationledgerCommand, dbDeleteMonetizationledger } =
      proxyquire(
        "../../../../src/db-layer/main/monetizationLedger/dbDeleteMonetizationledger",
        {
          models: { MonetizationLedger: MonetizationLedgerStub },
          "./query-cache-classes": {
            MonetizationLedgerQueryCacheInvalidator: sandbox.stub(),
          },
          "./utils/getMonetizationLedgerById": getMonetizationLedgerByIdStub,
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
      const cmd = new DbDeleteMonetizationledgerCommand({});
      expect(cmd.commandName).to.equal("dbDeleteMonetizationledger");
      expect(cmd.objectName).to.equal("monetizationLedger");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-monetizationledger-deleted",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call ElasticIndexer.deleteData with dbData.id", async () => {
      const cmd = new DbDeleteMonetizationledgerCommand({
        session: "sess",
        requestId: "req-1",
      });
      cmd.dbData = { id: 42 };

      await cmd.indexDataToElastic();

      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledWith(ElasticIndexerStub().deleteData, 42);
    });
  });

  describe("dbDeleteMonetizationledger", () => {
    it("should execute deletion command successfully", async () => {
      const mockInstance = { id: 10 };
      getMonetizationLedgerByIdStub.resolves(mockInstance);

      const input = {
        monetizationLedgerId: 10,
        session: "s",
        requestId: "r",
      };

      const result = await dbDeleteMonetizationledger(input);

      expect(result).to.deep.equal({ id: 10 });
    });
  });
  ////syncJoins() tests will be added here
});
