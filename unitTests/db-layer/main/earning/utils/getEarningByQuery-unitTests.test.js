const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getEarningByQuery module", () => {
  let sandbox;
  let getEarningByQuery;
  let EarningStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test Earning",
    getData: () => ({ id: fakeId, name: "Test Earning" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getEarningByQuery = proxyquire(
      "../../../../../src/db-layer/main/Earning/utils/getEarningByQuery",
      {
        models: { Earning: EarningStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
          BadRequestError: class BadRequestError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "BadRequestError";
            }
          },
        },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getEarningByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getEarningByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test Earning" });
      sinon.assert.calledOnce(EarningStub.findOne);
      sinon.assert.calledWith(EarningStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      EarningStub.findOne.resolves(null);

      const result = await getEarningByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(EarningStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getEarningByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getEarningByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      EarningStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getEarningByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingEarningByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      EarningStub.findOne.resolves({ getData: () => undefined });

      const result = await getEarningByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
