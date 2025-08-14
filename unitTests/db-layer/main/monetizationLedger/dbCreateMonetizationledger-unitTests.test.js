const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateMonetizationledgerCommand is exported from main code
describe("DbCreateMonetizationledgerCommand", () => {
  let DbCreateMonetizationledgerCommand, dbCreateMonetizationledger;
  let sandbox,
    MonetizationLedgerStub,
    ElasticIndexerStub,
    getMonetizationLedgerByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getMonetizationLedgerByIdStub = sandbox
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

    ({ DbCreateMonetizationledgerCommand, dbCreateMonetizationledger } =
      proxyquire(
        "../../../../src/db-layer/main/monetizationLedger/dbCreateMonetizationledger",
        {
          models: { MonetizationLedger: MonetizationLedgerStub },
          serviceCommon: { ElasticIndexer: ElasticIndexerStub },
          "./utils/getMonetizationLedgerById": getMonetizationLedgerByIdStub,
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
      const cmd = new DbCreateMonetizationledgerCommand({});
      expect(cmd.commandName).to.equal("dbCreateMonetizationledger");
      expect(cmd.objectName).to.equal("monetizationLedger");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-monetizationledger-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getMonetizationLedgerById and indexData", async () => {
      const cmd = new DbCreateMonetizationledgerCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getMonetizationLedgerByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing monetizationLedger if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockmonetizationLedger = { update: updateStub, getData: () => ({ id: 2 }) };

      MonetizationLedgerStub.findOne = sandbox.stub().resolves(mockmonetizationLedger);
      MonetizationLedgerStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          id: "id_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateMonetizationledgerCommand(input);
      await cmd.runDbCommand();

      expect(input.monetizationLedger).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new monetizationLedger if no unique match is found", async () => {
      MonetizationLedgerStub.findOne = sandbox.stub().resolves(null);
      MonetizationLedgerStub.findByPk = sandbox.stub().resolves(null);
      MonetizationLedgerStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          name: "name_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateMonetizationledgerCommand(input);
      await cmd.runDbCommand();

      expect(input.monetizationLedger).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(MonetizationLedgerStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      MonetizationLedgerStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateMonetizationledgerCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateMonetizationledger", () => {
    it("should execute successfully and return dbData", async () => {
      MonetizationLedgerStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "monetizationLedger" } };
      const result = await dbCreateMonetizationledger(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
