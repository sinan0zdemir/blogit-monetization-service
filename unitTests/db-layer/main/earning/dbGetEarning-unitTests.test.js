const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetEarningCommand is exported from main code

describe("DbGetEarningCommand", () => {
  let DbGetEarningCommand, dbGetEarning;
  let sandbox, EarningStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.earningId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetEarningCommand, dbGetEarning } = proxyquire(
      "../../../../src/db-layer/main/earning/dbGetEarning",
      {
        models: { Earning: EarningStub },
        dbCommand: {
          DBGetSequelizeCommand: BaseCommandStub,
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
    it("should set command metadata correctly", () => {
      const cmd = new DbGetEarningCommand({});
      expect(cmd.commandName).to.equal("dbGetEarning");
      expect(cmd.objectName).to.equal("earning");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call Earning.getCqrsJoins if exists", async () => {
      const cmd = new DbGetEarningCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(EarningStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete EarningStub.getCqrsJoins;
      const cmd = new DbGetEarningCommand({});
      let errorThrown = false;
      try {
        await cmd.getCqrsJoins({});
      } catch (err) {
        errorThrown = true;
      }

      expect(errorThrown).to.be.false;
    });
  });

  describe("buildIncludes", () => {
    it("should return [] includes", () => {
      const cmd = new DbGetEarningCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetEarningCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetEarning", () => {
    it("should execute dbGetEarning and return earning data", async () => {
      const result = await dbGetEarning({
        earningId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
