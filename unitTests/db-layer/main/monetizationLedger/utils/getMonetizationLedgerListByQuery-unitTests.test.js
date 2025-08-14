const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("getMonetizationLedgerListByQuery module", () => {
  let sandbox;
  let getMonetizationLedgerListByQuery;
  let MonetizationLedgerStub;

  const fakeList = [
    { getData: () => ({ id: "1", name: "Item 1" }) },
    { getData: () => ({ id: "2", name: "Item 2" }) },
  ];

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      findAll: sandbox.stub().resolves(fakeList),
    };

    getMonetizationLedgerListByQuery = proxyquire(
      "../../../../../src/db-layer/main/MonetizationLedger/utils/getMonetizationLedgerListByQuery",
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

  describe("getMonetizationLedgerListByQuery", () => {
    it("should return list of getData() results if query is valid", async () => {
      const result = await getMonetizationLedgerListByQuery({ isActive: true });

      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);

      sinon.assert.calledOnce(MonetizationLedgerStub.findAll);
      sinon.assert.calledWithMatch(MonetizationLedgerStub.findAll, {
        where: { isActive: true },
      });
    });

    it("should return [] if findAll returns null", async () => {
      MonetizationLedgerStub.findAll.resolves(null);

      const result = await getMonetizationLedgerListByQuery({ active: false });
      expect(result).to.deep.equal([]);
    });

    it("should return [] if findAll returns empty array", async () => {
      MonetizationLedgerStub.findAll.resolves([]);

      const result = await getMonetizationLedgerListByQuery({
        clientId: "xyz",
      });
      expect(result).to.deep.equal([]);
    });

    it("should return list of undefineds if getData() returns undefined", async () => {
      MonetizationLedgerStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);

      const result = await getMonetizationLedgerListByQuery({ active: true });
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should throw BadRequestError if query is undefined", async () => {
      try {
        await getMonetizationLedgerListByQuery(undefined);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw BadRequestError if query is not an object", async () => {
      try {
        await getMonetizationLedgerListByQuery("not-an-object");
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid query");
      }
    });

    it("should throw HttpServerError if findAll fails", async () => {
      MonetizationLedgerStub.findAll.rejects(new Error("findAll failed"));

      try {
        await getMonetizationLedgerListByQuery({ some: "query" });
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingMonetizationLedgerListByQuery",
        );
        expect(err.details.message).to.equal("findAll failed");
      }
    });
  });
});
