const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetMonetizationledgerCommand is exported from main code

describe("DbGetMonetizationledgerCommand", () => {
  let DbGetMonetizationledgerCommand, dbGetMonetizationledger;
  let sandbox, MonetizationLedgerStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.monetizationLedgerId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetMonetizationledgerCommand, dbGetMonetizationledger } = proxyquire(
      "../../../../src/db-layer/main/monetizationLedger/dbGetMonetizationledger",
      {
        models: { MonetizationLedger: MonetizationLedgerStub },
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
      const cmd = new DbGetMonetizationledgerCommand({});
      expect(cmd.commandName).to.equal("dbGetMonetizationledger");
      expect(cmd.objectName).to.equal("monetizationLedger");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call MonetizationLedger.getCqrsJoins if exists", async () => {
      const cmd = new DbGetMonetizationledgerCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(MonetizationLedgerStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete MonetizationLedgerStub.getCqrsJoins;
      const cmd = new DbGetMonetizationledgerCommand({});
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
      const cmd = new DbGetMonetizationledgerCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetMonetizationledgerCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetMonetizationledger", () => {
    it("should execute dbGetMonetizationledger and return monetizationLedger data", async () => {
      const result = await dbGetMonetizationledger({
        monetizationLedgerId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
