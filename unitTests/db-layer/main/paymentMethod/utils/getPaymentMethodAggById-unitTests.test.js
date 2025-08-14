const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPaymentMethodAggById module", () => {
  let sandbox;
  let getPaymentMethodAggById;
  let PaymentMethodStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test PaymentMethod" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getPaymentMethodAggById = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/getPaymentMethodAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getPaymentMethodAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getPaymentMethodAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PaymentMethodStub.findOne);
      sinon.assert.calledOnce(PaymentMethodStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getPaymentMethodAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PaymentMethodStub.findAll);
      sinon.assert.calledOnce(PaymentMethodStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      PaymentMethodStub.findOne.resolves(null);
      const result = await getPaymentMethodAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      PaymentMethodStub.findAll.resolves([]);
      const result = await getPaymentMethodAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      PaymentMethodStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPaymentMethodAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      PaymentMethodStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentMethodAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      PaymentMethodStub.findOne.rejects(new Error("fail"));
      try {
        await getPaymentMethodAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      PaymentMethodStub.findAll.rejects(new Error("all fail"));
      try {
        await getPaymentMethodAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      PaymentMethodStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getPaymentMethodAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
