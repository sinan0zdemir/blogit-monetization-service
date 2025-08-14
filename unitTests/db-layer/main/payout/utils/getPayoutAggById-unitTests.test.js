const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getPayoutAggById module", () => {
  let sandbox;
  let getPayoutAggById;
  let PayoutStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Payout" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    PayoutStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getPayoutAggById = proxyquire(
      "../../../../../src/db-layer/main/Payout/utils/getPayoutAggById",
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

  describe("getPayoutAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getPayoutAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(PayoutStub.findOne);
      sinon.assert.calledOnce(PayoutStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getPayoutAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(PayoutStub.findAll);
      sinon.assert.calledOnce(PayoutStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      PayoutStub.findOne.resolves(null);
      const result = await getPayoutAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      PayoutStub.findAll.resolves([]);
      const result = await getPayoutAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      PayoutStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getPayoutAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      PayoutStub.findOne.resolves({ getData: () => undefined });
      const result = await getPayoutAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      PayoutStub.findOne.rejects(new Error("fail"));
      try {
        await getPayoutAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPayoutAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      PayoutStub.findAll.rejects(new Error("all fail"));
      try {
        await getPayoutAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPayoutAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      PayoutStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getPayoutAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingPayoutAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
