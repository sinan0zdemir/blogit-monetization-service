const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbCreateEarningCommand is exported from main code
describe("DbCreateEarningCommand", () => {
  let DbCreateEarningCommand, dbCreateEarning;
  let sandbox,
    EarningStub,
    ElasticIndexerStub,
    getEarningByIdStub,
    BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
      findByPk: sandbox.stub(),
      create: sandbox.stub(),
    };

    getEarningByIdStub = sandbox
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

    ({ DbCreateEarningCommand, dbCreateEarning } = proxyquire(
      "../../../../src/db-layer/main/earning/dbCreateEarning",
      {
        models: { Earning: EarningStub },
        serviceCommon: { ElasticIndexer: ElasticIndexerStub },
        "./utils/getEarningById": getEarningByIdStub,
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
      const cmd = new DbCreateEarningCommand({});
      expect(cmd.commandName).to.equal("dbCreateEarning");
      expect(cmd.objectName).to.equal("earning");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.dbEvent).to.equal(
        "blogit-monetization-service-dbevent-earning-created",
      );
    });
  });

  describe("indexDataToElastic", () => {
    it("should call getEarningById and indexData", async () => {
      const cmd = new DbCreateEarningCommand({
        session: "session-id",
        requestId: "req-123",
      });
      cmd.dbData = { id: 1 };

      await cmd.indexDataToElastic();

      sinon.assert.calledWith(getEarningByIdStub, 1);
      sinon.assert.calledOnce(ElasticIndexerStub);
      sinon.assert.calledOnce(ElasticIndexerStub().indexData);
    });
  });

  /* describe("runDbCommand", () => {
    

    it("should update existing earning if found by unique index", async () => {
      const updateStub = sandbox.stub().resolves();
      const mockearning = { update: updateStub, getData: () => ({ id: 2 }) };

      EarningStub.findOne = sandbox.stub().resolves(mockearning);
      EarningStub.findByPk = sandbox.stub().resolves(null);

      const input = {
        dataClause: {
          
          articleAccessOrderId: "articleAccessOrderId_value",
          
          beneficiaryType: "beneficiaryType_value",
          
          beneficiaryId: "beneficiaryId_value",
          
          name: "updated"
        },
        checkoutResult: {}
      };

      const cmd = new DbCreateEarningCommand(input);
      await cmd.runDbCommand();

      expect(input.earning).to.deep.equal({ id: 2 });
      sinon.assert.calledOnce(updateStub);
    });

    it("should create new earning if no unique match is found", async () => {
      EarningStub.findOne = sandbox.stub().resolves(null);
      EarningStub.findByPk = sandbox.stub().resolves(null);
      EarningStub.create.resolves({
        getData: () => ({ id: 5, name: "new" }),
      });

      const input = {
        dataClause: {
          
          articleAccessOrderId: "articleAccessOrderId_value",
          
          beneficiaryType: "beneficiaryType_value",
          
          beneficiaryId: "beneficiaryId_value",
          
          name: "new"
        }
      };

      const cmd = new DbCreateEarningCommand(input);
      await cmd.runDbCommand();

      expect(input.earning).to.deep.equal({ id: 5, name: "new" });
      sinon.assert.calledOnce(EarningStub.create);
    });

    it("should throw HttpServerError on Sequelize update failure", async () => {
      EarningStub.findByPk.rejects(new Error("Update failed"));

      const input = {
        dataClause: { id: 3 },
        checkoutResult: {},
      };

      const cmd = new DbCreateEarningCommand(input);

      try {
        await cmd.runDbCommand();
        throw new Error("Should have thrown");
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect(err.message).to.include("Error in checking unique index");
      }
    });
  });*/ //// go back to fix

  describe("dbCreateEarning", () => {
    it("should execute successfully and return dbData", async () => {
      EarningStub.create.resolves({ getData: () => ({ id: 9 }) });

      const input = { dataClause: { name: "earning" } };
      const result = await dbCreateEarning(input);

      expect(result).to.deep.equal({ id: 9 });
    });
  });
});
