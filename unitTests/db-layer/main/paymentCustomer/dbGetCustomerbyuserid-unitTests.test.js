const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetCustomerbyuseridCommand is exported from main code

describe("DbGetCustomerbyuseridCommand", () => {
  let DbGetCustomerbyuseridCommand, dbGetCustomerbyuserid;
  let sandbox, PaymentCustomerStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.paymentCustomerId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetCustomerbyuseridCommand, dbGetCustomerbyuserid } = proxyquire(
      "../../../../src/db-layer/main/paymentCustomer/dbGetCustomerbyuserid",
      {
        models: { PaymentCustomer: PaymentCustomerStub },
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
      const cmd = new DbGetCustomerbyuseridCommand({});
      expect(cmd.commandName).to.equal("dbGetCustomerbyuserid");
      expect(cmd.objectName).to.equal("paymentCustomer");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call PaymentCustomer.getCqrsJoins if exists", async () => {
      const cmd = new DbGetCustomerbyuseridCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(PaymentCustomerStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete PaymentCustomerStub.getCqrsJoins;
      const cmd = new DbGetCustomerbyuseridCommand({});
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
      const cmd = new DbGetCustomerbyuseridCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetCustomerbyuseridCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetCustomerbyuserid", () => {
    it("should execute dbGetCustomerbyuserid and return paymentCustomer data", async () => {
      const result = await dbGetCustomerbyuserid({
        paymentCustomerId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
