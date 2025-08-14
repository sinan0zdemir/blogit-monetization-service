const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getIdListOfPaymentMethodByField module", () => {
  let sandbox;
  let getIdListOfPaymentMethodByField;
  let PaymentMethodStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
      findAll: sandbox.stub().resolves([{ id: "1" }, { id: "2" }]),
      paymentMethodId: "example-type",
    };

    getIdListOfPaymentMethodByField = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/getIdListOfPaymentMethodByField",
      {
        models: { PaymentMethod: PaymentMethodStub },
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

  describe("getIdListOfPaymentMethodByField", () => {
    it("should return list of IDs when valid field and value is given", async () => {
      PaymentMethodStub["paymentMethodId"] = "string";
      const result = await getIdListOfPaymentMethodByField(
        "paymentMethodId",
        "test-value",
        false,
      );
      expect(result).to.deep.equal(["1", "2"]);
      sinon.assert.calledOnce(PaymentMethodStub.findAll);
    });

    it("should return list of IDs using Op.contains if isArray is true", async () => {
      PaymentMethodStub["paymentMethodId"] = "string";
      const result = await getIdListOfPaymentMethodByField(
        "paymentMethodId",
        "val",
        true,
      );
      const call = PaymentMethodStub.findAll.getCall(0);
      expect(call.args[0].where["paymentMethodId"][Op.contains]).to.include(
        "val",
      );
    });

    it("should throw BadRequestError if field name is invalid", async () => {
      try {
        await getIdListOfPaymentMethodByField("nonexistentField", "x", false);
        throw new Error("Expected BadRequestError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("BadRequestError");
        expect(err.details.message).to.include("Invalid field name");
      }
    });

    it("should throw BadRequestError if field value has wrong type", async () => {
      PaymentMethodStub["paymentMethodId"] = 123; // expects number

      try {
        await getIdListOfPaymentMethodByField(
          "paymentMethodId",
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
      PaymentMethodStub.findAll.resolves([]);
      PaymentMethodStub["paymentMethodId"] = "string";

      try {
        await getIdListOfPaymentMethodByField(
          "paymentMethodId",
          "nomatch",
          false,
        );
        throw new Error("Expected NotFoundError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.name).to.equal("NotFoundError");
        expect(err.details.message).to.include(
          "PaymentMethod with the specified criteria not found",
        );
      }
    });

    it("should wrap findAll error in HttpServerError", async () => {
      PaymentMethodStub.findAll.rejects(new Error("query failed"));
      PaymentMethodStub["paymentMethodId"] = "string";

      try {
        await getIdListOfPaymentMethodByField("paymentMethodId", "test", false);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.details.message).to.equal("query failed");
      }
    });
  });
});
