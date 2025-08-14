const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPaymentMethodById module", () => {
  let sandbox;
  let getPaymentMethodById;
  let PaymentMethodStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test PaymentMethod" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PaymentMethodStub = {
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

    getPaymentMethodById = proxyquire(
      "../../../../../src/db-layer/main/PaymentMethod/utils/getPaymentMethodById",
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

  describe("getPaymentMethodById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getPaymentMethodById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PaymentMethodStub.findOne);
      sinon.assert.calledWith(
        PaymentMethodStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getPaymentMethodById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PaymentMethodStub.findAll);
      sinon.assert.calledWithMatch(PaymentMethodStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      PaymentMethodStub.findOne.resolves(null);
      const result = await getPaymentMethodById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      PaymentMethodStub.findAll.resolves([]);
      const result = await getPaymentMethodById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      PaymentMethodStub.findOne.rejects(new Error("DB failure"));
      try {
        await getPaymentMethodById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodById",
        );
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      PaymentMethodStub.findAll.rejects(new Error("array failure"));
      try {
        await getPaymentMethodById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPaymentMethodById",
        );
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      PaymentMethodStub.findOne.resolves({ getData: () => undefined });
      const result = await getPaymentMethodById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      PaymentMethodStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPaymentMethodById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
