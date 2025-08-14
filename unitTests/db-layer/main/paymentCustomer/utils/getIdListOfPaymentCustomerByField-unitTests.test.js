const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfPaymentCustomerByField module", () => {
  let sandbox;
  let getIdListOfPaymentCustomerByField;
  let PaymentCustomerStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      userId: "example-type",
    };

    getIdListOfPaymentCustomerByField = proxyquire(
      "../../../../../src/db-layer/main/PaymentCustomer/utils/getIdListOfPaymentCustomerByField",
      {
        models: { PaymentCustomer: PaymentCustomerStub },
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

  describe("getIdListOfPaymentCustomerByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      PaymentCustomerStub["userId"] = "string";
      const result = await getIdListOfPaymentCustomerByField(
        "userId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(PaymentCustomerStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      PaymentCustomerStub["userId"] = "string";
      const result = await getIdListOfPaymentCustomerByField(
        "userId",
        "val",
        true,
      );
      const call = PaymentCustomerStub.findAll.getCall(0);
      expect(call.args[0].where["userId"][Op.contains]).to.include("val");
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfPaymentCustomerByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      PaymentCustomerStub["userId"] = 123; // expects number

      try {
        await getIdListOfPaymentCustomerByField("userId", "wrong-type", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field value type");
      }
    });

    it("should throw NotFoundError if no records are found", async () => {
      PaymentCustomerStub.findAll.resolves([]);
      PaymentCustomerStub["userId"] = "string";

      try {
        await getIdListOfPaymentCustomerByField("userId", "nomatch", false);
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "PaymentCustomer with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      PaymentCustomerStub.findAll.rejects(new Error("query failed"));
      PaymentCustomerStub["userId"] = "string";

      try {
        await getIdListOfPaymentCustomerByField("userId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
