const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfPayoutByField module", () => {
  let sandbox;
  let getIdListOfPayoutByField;
  let PayoutStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      beneficiaryType: "example-type",
    };

    getIdListOfPayoutByField = proxyquire(
      "../../../../../src/db-layer/main/Payout/utils/getIdListOfPayoutByField",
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

  describe("getIdListOfPayoutByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      PayoutStub["beneficiaryType"] = "string";
      const result = await getIdListOfPayoutByField(
        "beneficiaryType",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(PayoutStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      PayoutStub["beneficiaryType"] = "string";
      const result = await getIdListOfPayoutByField(
        "beneficiaryType",
        "val",
        true,
      );
      const call = PayoutStub.findAll.getCall(0);
      expect(call.args[0].where["beneficiaryType"][Op.contains]).to.include(
        "val",
      );
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfPayoutByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      PayoutStub["beneficiaryType"] = 123; // expects number

      try {
        await getIdListOfPayoutByField("beneficiaryType", "wrong-type", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      PayoutStub.findAll.resolves([]);
      PayoutStub["beneficiaryType"] = "string";

      try {
        await getIdListOfPayoutByField("beneficiaryType", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "Payout with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      PayoutStub.findAll.rejects(new Error("query failed"));
      PayoutStub["beneficiaryType"] = "string";

      try {
        await getIdListOfPayoutByField("beneficiaryType", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
