const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfEarningByField module", () => {
  let sandbox;
  let getIdListOfEarningByField;
  let EarningStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      articleAccessOrderId: "example-type",
    };

    getIdListOfEarningByField = proxyquire(
      "../../../../../src/db-layer/main/Earning/utils/getIdListOfEarningByField",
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

  describe("getIdListOfEarningByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      EarningStub["articleAccessOrderId"] = "string";
      const result = await getIdListOfEarningByField(
        "articleAccessOrderId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(EarningStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      EarningStub["articleAccessOrderId"] = "string";
      const result = await getIdListOfEarningByField(
        "articleAccessOrderId",
        "val",
        true,
      );
      const call = EarningStub.findAll.getCall(0);
      expect(
        call.args[0].where["articleAccessOrderId"][Op.contains],
      ).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfEarningByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      EarningStub["articleAccessOrderId"] = 123; // expects number

      try {
        await getIdListOfEarningByField(
          "articleAccessOrderId",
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
      EarningStub.findAll.resolves([]);
      EarningStub["articleAccessOrderId"] = "string";

      try {
        await getIdListOfEarningByField(
          "articleAccessOrderId",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "Earning with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      EarningStub.findAll.rejects(new Error("query failed"));
      EarningStub["articleAccessOrderId"] = "string";

      try {
        await getIdListOfEarningByField("articleAccessOrderId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
