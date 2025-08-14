const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getMonetizationLedgerAggById module", () => {
  let sandbox;
  let getMonetizationLedgerAggById;
  let MonetizationLedgerStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test MonetizationLedger" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getMonetizationLedgerAggById = proxyquire(
      "../../../../../src/db-layer/main/MonetizationLedger/utils/getMonetizationLedgerAggById",
      {
        models: { MonetizationLedger: MonetizationLedgerStub },
        common: {
          HttpServerError: class HttpServerError extends Error {
            constructor(msg, details) {
              super(msg);
              this.name = "HttpServerError";
              this.details = details;
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getMonetizationLedgerAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getMonetizationLedgerAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(MonetizationLedgerStub.findOne);
      sinon.assert.calledOnce(MonetizationLedgerStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getMonetizationLedgerAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(MonetizationLedgerStub.findAll);
      sinon.assert.calledOnce(MonetizationLedgerStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      MonetizationLedgerStub.findOne.resolves(null);
      const result = await getMonetizationLedgerAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      MonetizationLedgerStub.findAll.resolves([]);
      const result = await getMonetizationLedgerAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      MonetizationLedgerStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getMonetizationLedgerAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      MonetizationLedgerStub.findOne.resolves({ getData: () => undefined });
      const result = await getMonetizationLedgerAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      MonetizationLedgerStub.findOne.rejects(new Error("fail"));
      try {
        await getMonetizationLedgerAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      MonetizationLedgerStub.findAll.rejects(new Error("all fail"));
      try {
        await getMonetizationLedgerAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      MonetizationLedgerStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getMonetizationLedgerAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
