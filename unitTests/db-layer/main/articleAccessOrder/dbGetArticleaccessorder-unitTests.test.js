const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//these tests will work when DbGetArticleaccessorderCommand is exported from main code

describe("DbGetArticleaccessorderCommand", () => {
  let DbGetArticleaccessorderCommand, dbGetArticleaccessorder;
  let sandbox, ArticleAccessOrderStub, BaseCommandStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    ArticleAccessOrderStub = {
      getCqrsJoins: sandbox.stub().resolves(),
    };

    BaseCommandStub = class {
      constructor(input, model) {
        this.input = input;
        this.model = model;
        this.session = input.session;
        this.requestId = input.requestId;
        this.dataClause = input.dataClause || {};
        this.dbData = { id: input.articleAccessOrderId || 101 };
      }

      async execute() {
        return this.dbData;
      }

      loadHookFunctions() {}
      initOwnership() {}
      createEntityCacher() {}
    };

    ({ DbGetArticleaccessorderCommand, dbGetArticleaccessorder } = proxyquire(
      "../../../../src/db-layer/main/articleAccessOrder/dbGetArticleaccessorder",
      {
        models: { ArticleAccessOrder: ArticleAccessOrderStub },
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
      const cmd = new DbGetArticleaccessorderCommand({});
      expect(cmd.commandName).to.equal("dbGetArticleaccessorder");
      expect(cmd.objectName).to.equal("articleAccessOrder");
      expect(cmd.serviceLabel).to.equal("blogit-monetization-service");
      expect(cmd.nullResult).to.be.false;
    });
  });

  describe("getCqrsJoins", () => {
    it("should call ArticleAccessOrder.getCqrsJoins if exists", async () => {
      const cmd = new DbGetArticleaccessorderCommand({});
      await cmd.getCqrsJoins({ test: true });
      sinon.assert.calledOnce(ArticleAccessOrderStub.getCqrsJoins);
    });

    it("should skip getCqrsJoins if method is missing", async () => {
      delete ArticleAccessOrderStub.getCqrsJoins;
      const cmd = new DbGetArticleaccessorderCommand({});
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
      const cmd = new DbGetArticleaccessorderCommand({});
      const result = cmd.buildIncludes(true);
      expect(result).to.deep.equal([]);
    });

    it("should return [] includes even if getJoins is absent", () => {
      const cmd = new DbGetArticleaccessorderCommand({}); // input.getJoins is undefined
      const result = cmd.buildIncludes(false);
      expect(result).to.deep.equal([]);
    });
  });

  describe("dbGetArticleaccessorder", () => {
    it("should execute dbGetArticleaccessorder and return articleAccessOrder data", async () => {
      const result = await dbGetArticleaccessorder({
        articleAccessOrderId: 777,
        session: "sess",
        requestId: "req",
      });

      expect(result).to.deep.equal({ id: 777 });
    });
  });
});
