const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreatePayoutCommand is exported from main code
describe("DbCreatePayoutCommand", () => {
  let DbCreatePayoutCommand, dbCreatePayout;
  let sandbox,
    PayoutStub,
    ElasticIndexerStub,
    getPayoutByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getPayoutByIdStub = sandbox.stub().resolves({ id: 1, name: "Mock Client" });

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

    ({ DbCreatePayoutCommand, dbCreatePayout } = proxyquire(
      "../../../../src/db-layer/main/payout/dbCreatePayout",
      {
        models: { Payout: PayoutStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getPayoutById": getPayoutByIdStub,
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
      const cmd = new DbCreatePayoutCommand({});
      expect(cmd.commandName).to.equal("dbCreatePayout");
      expect(cmd.objectName).to.equal("payout");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-payout-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getPayoutById and indexData", async () => {
      const cmd = new DbCreatePayoutCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getPayoutByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing payout if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockpayout = { update: updateStub, getData: () => ({ id: 2 }) };

      PayoutStub.findOne = sandbox.stub().resolves(mockpayout);
      PayoutStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          beneficiaryType: "beneficiaryType_value",
          
          beneficiaryId: "beneficiaryId_value",
          
          scheduledAt: "scheduledAt_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreatePayoutCommand(input);
      await cmd.runDbCommand();

      expect(input.payout).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new payout if no unique match is found", async () => {
      PayoutStub.findOne = sandbox.stub().resolves(null);
      PayoutStub.findByPk = sandbox.stub().resolves(null);
      PayoutStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          beneficiaryType: "beneficiaryType_value",
          
          beneficiaryId: "beneficiaryId_value",
          
          scheduledAt: "scheduledAt_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreatePayoutCommand(input);
      await cmd.runDbCommand();

      expect(input.payout).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(PayoutStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      PayoutStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreatePayoutCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreatePayout", () => {
    it("should execute successfully and return dbData", async () => {
      PayoutStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "payout" } };
      const result = await dbCreatePayout(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
