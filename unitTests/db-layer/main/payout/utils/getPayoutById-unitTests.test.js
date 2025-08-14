const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPayoutById module", () => {
  let sandbox;
  let getPayoutById;
  let PayoutStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Payout" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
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

    getPayoutById = proxyquire(
      "../../../../../src/db-layer/main/Payout/utils/getPayoutById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getPayoutById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getPayoutById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PayoutStub.findOne);
      sinon.assert.calledWith(
        PayoutStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getPayoutById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PayoutStub.findAll);
      sinon.assert.calledWithMatch(PayoutStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      PayoutStub.findOne.resolves(null);
      const result = await getPayoutById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      PayoutStub.findAll.resolves([]);
      const result = await getPayoutById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      PayoutStub.findOne.rejects(new Error("DB failure"));
      try {
        await getPayoutById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingPayoutById");
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      PayoutStub.findAll.rejects(new Error("array failure"));
      try {
        await getPayoutById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingPayoutById");
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      PayoutStub.findOne.resolves({ getData: () => undefined });
      const result = await getPayoutById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      PayoutStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPayoutById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
