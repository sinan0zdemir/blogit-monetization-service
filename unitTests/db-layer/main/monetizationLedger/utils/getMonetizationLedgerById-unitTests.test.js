const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getMonetizationLedgerById module", () => {
  let sandbox;
  let getMonetizationLedgerById;
  let MonetizationLedgerStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test MonetizationLedger" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      findOne: sandbox.stub().resolves({
        getData: () => fakeData,
      }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
    };

    getMonetizationLedgerById = proxyquire(
      "../../../../../src/db-layer/main/MonetizationLedger/utils/getMonetizationLedgerById",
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

  describe("getMonetizationLedgerById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getMonetizationLedgerById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(MonetizationLedgerStub.findOne);
      sinon.assert.calledWith(
        MonetizationLedgerStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getMonetizationLedgerById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(MonetizationLedgerStub.findAll);
      sinon.assert.calledWithMatch(MonetizationLedgerStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      MonetizationLedgerStub.findOne.resolves(null);
      const result = await getMonetizationLedgerById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      MonetizationLedgerStub.findAll.resolves([]);
      const result = await getMonetizationLedgerById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      MonetizationLedgerStub.findOne.rejects(new Error("DB failure"));
      try {
        await getMonetizationLedgerById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      MonetizationLedgerStub.findAll.rejects(new Error("array failure"));
      try {
        await getMonetizationLedgerById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      MonetizationLedgerStub.findOne.resolves({ getData: () => undefined });
      const result = await getMonetizationLedgerById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      MonetizationLedgerStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getMonetizationLedgerById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
