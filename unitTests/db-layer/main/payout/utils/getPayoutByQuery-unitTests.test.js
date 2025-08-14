const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getPayoutByQuery module", () => {
  let sandbox;
  let getPayoutByQuery;
  let PayoutStub;

  const fakeId = "uuid-123";
  const fakeRecord = {
    id: fakeId,
    name: "Test Payout",
    getData: () => ({ id: fakeId, name: "Test Payout" }),
  };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
      findOne: sandbox.stub().resolves(fakeRecord),
    };

    getPayoutByQuery = proxyquire(
      "../../../../../src/db-layer/main/Payout/utils/getPayoutByQuery",
      {
        models: { Payout: PayoutStub },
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

  describe("getPayoutByQuery", () => {
    it("should return the result of getData if found", async () => {
      const result = await getPayoutByQuery({ id: fakeId });

      expect(result).to.deep.equal({ id: fakeId, name: "Test Payout" });
      sinon.assert.calledOnce(PayoutStub.findOne);
      sinon.assert.calledWith(PayoutStub.findOne, {
        where: {
          id: fakeId,
          isActive: true,
        },
      });
    });

    it("should return null if no record is found", async () => {
      PayoutStub.findOne.resolves(null);

      const result = await getPayoutByQuery({ id: fakeId });

      expect(result).to.be.null;
      sinon.assert.calledOnce(PayoutStub.findOne);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getPayoutByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getPayoutByQuery("invalid-query");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should wrap findOne errors in HttpServerError", async () => {
      PayoutStub.findOne.rejects(new Error("findOne failed"));

      try {
        await getPayoutByQuery({ test: true });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPayoutByQuery",
        );
        expect(err.details.message).to.equal("findOne failed");
      }
    });

    it("should return undefined if getData returns undefined", async () => {
      PayoutStub.findOne.resolves({ getData: () => undefined });

      const result = await getPayoutByQuery({ id: fakeId });

      expect(result).to.be.undefined;
    });
  });
});
