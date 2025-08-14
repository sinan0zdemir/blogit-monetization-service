const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfMonetizationLedgerByField module", () => {
  let sandbox;
  let getIdListOfMonetizationLedgerByField;
  let MonetizationLedgerStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    MonetizationLedgerStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      eventType: "example-type",
    };

    getIdListOfMonetizationLedgerByField = proxyquire(
      "../../../../../src/db-layer/main/MonetizationLedger/utils/getIdListOfMonetizationLedgerByField",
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
          NotFoundError: class NotFoundError extends Error {
            constructor(msg) {
              super(msg);
              this.name = "NotFoundError";
            }
          },
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getIdListOfMonetizationLedgerByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      MonetizationLedgerStub["eventType"] = "string";
      const result = await getIdListOfMonetizationLedgerByField(
        "eventType",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(MonetizationLedgerStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      MonetizationLedgerStub["eventType"] = "string";
      const result = await getIdListOfMonetizationLedgerByField(
        "eventType",
        "val",
        true,
      );
      const call = MonetizationLedgerStub.findAll.getCall(0);
      expect(call.args[0].where["eventType"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfMonetizationLedgerByField(
          "nonexistentField",
          "x",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      MonetizationLedgerStub["eventType"] = 123; // expects number

      try {
        await getIdListOfMonetizationLedgerByField(
          "eventType",
          "wrong-type",
          false,
        );
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      MonetizationLedgerStub.findAll.resolves([]);
      MonetizationLedgerStub["eventType"] = "string";

      try {
        await getIdListOfMonetizationLedgerByField(
          "eventType",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "MonetizationLedger with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      MonetizationLedgerStub.findAll.rejects(new Error("query failed"));
      MonetizationLedgerStub["eventType"] = "string";

      try {
        await getIdListOfMonetizationLedgerByField("eventType", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
