const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetPaymentbyorderidCommand is exported from main code

describe("DbGetPaymentbyorderidCommand", () => {
  let DbGetPaymentbyorderidCommand, dbGetPaymentbyorderid;
  let sandbox, ArticleAccessOrderPaymentStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderPaymentStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.articleAccessOrderPaymentId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetPaymentbyorderidCommand, dbGetPaymentbyorderid } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrderPayment/dbGetPaymentbyorderid",
      {
        models: { ArticleAccessOrderPayment: ArticleAccessOrderPaymentStub },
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
      const cmd = new DbGetPaymentbyorderidCommand({});
      expect(cmd.commandName).to.equal("dbGetPaymentbyorderid");
      expect(cmd.objectName).to.equal("articleAccessOrderPayment");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call ArticleAccessOrderPayment.getCqrsJoins if exists", async () => {
      const cmd = new DbGetPaymentbyorderidCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(ArticleAccessOrderPaymentStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete ArticleAccessOrderPaymentStub.getCqrsJoins;
      const cmd = new DbGetPaymentbyorderidCommand({});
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
      const cmd = new DbGetPaymentbyorderidCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetPaymentbyorderidCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetPaymentbyorderid", () => {
    it("should execute dbGetPaymentbyorderid and return articleAccessOrderPayment data", async () => {
      const result = await dbGetPaymentbyorderid({
        articleAccessOrderPaymentId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
