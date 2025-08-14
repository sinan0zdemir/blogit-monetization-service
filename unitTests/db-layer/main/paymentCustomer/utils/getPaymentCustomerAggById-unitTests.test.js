const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPaymentCustomerAggById module", () => {
  let sandbox;
  let getPaymentCustomerAggById;
  let PaymentCustomerStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test PaymentCustomer" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getPaymentCustomerAggById = proxyquire(
      "../../../../../src/db-layer/main/PaymentCustomer/utils/getPaymentCustomerAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getPaymentCustomerAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getPaymentCustomerAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PaymentCustomerStub.findOne);
      sinon.assert.calledOnce(PaymentCustomerStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getPaymentCustomerAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PaymentCustomerStub.findAll);
      sinon.assert.calledOnce(PaymentCustomerStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      PaymentCustomerStub.findOne.resolves(null);
      const result = await getPaymentCustomerAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      PaymentCustomerStub.findAll.resolves([]);
      const result = await getPaymentCustomerAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      PaymentCustomerStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPaymentCustomerAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      PaymentCustomerStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentCustomerAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      PaymentCustomerStub.findOne.rejects(new Error("fail"));
      try {
        await getPaymentCustomerAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      PaymentCustomerStub.findAll.rejects(new Error("all fail"));
      try {
        await getPaymentCustomerAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      PaymentCustomerStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getPaymentCustomerAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
