const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPaymentCustomerById module", () => {
  let sandbox;
  let getPaymentCustomerById;
  let PaymentCustomerStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test PaymentCustomer" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentCustomerStub = {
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

    getPaymentCustomerById = proxyquire(
      "../../../../../src/db-layer/main/PaymentCustomer/utils/getPaymentCustomerById",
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

  describe("getPaymentCustomerById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getPaymentCustomerById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PaymentCustomerStub.findOne);
      sinon.assert.calledWith(
        PaymentCustomerStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getPaymentCustomerById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PaymentCustomerStub.findAll);
      sinon.assert.calledWithMatch(PaymentCustomerStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      PaymentCustomerStub.findOne.resolves(null);
      const result = await getPaymentCustomerById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      PaymentCustomerStub.findAll.resolves([]);
      const result = await getPaymentCustomerById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      PaymentCustomerStub.findOne.rejects(new Error("DB failure"));
      try {
        await getPaymentCustomerById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      PaymentCustomerStub.findAll.rejects(new Error("array failure"));
      try {
        await getPaymentCustomerById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentCustomerById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      PaymentCustomerStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentCustomerById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      PaymentCustomerStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPaymentCustomerById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
