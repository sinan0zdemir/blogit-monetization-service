const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetPayoutCommand is exported from main code

describe("DbGetPayoutCommand", () => {
  let DbGetPayoutCommand, dbGetPayout;
  let sandbox, PayoutStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.payoutId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetPayoutCommand, dbGetPayout } = proxyquire(
      "../../../../src/db-layer/main/payout/dbGetPayout",
      {
        models: { Payout: PayoutStub },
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
      const cmd = new DbGetPayoutCommand({});
      expect(cmd.commandName).to.equal("dbGetPayout");
      expect(cmd.objectName).to.equal("payout");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call Payout.getCqrsJoins if exists", async () => {
      const cmd = new DbGetPayoutCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(PayoutStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete PayoutStub.getCqrsJoins;
      const cmd = new DbGetPayoutCommand({});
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
      const cmd = new DbGetPayoutCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetPayoutCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetPayout", () => {
    it("should execute dbGetPayout and return payout data", async () => {
      const result = await dbGetPayout({
        payoutId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
