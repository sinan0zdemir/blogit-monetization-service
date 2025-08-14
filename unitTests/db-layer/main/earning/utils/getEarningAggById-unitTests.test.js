const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getEarningAggById module", () => {
  let sandbox;
  let getEarningAggById;
  let EarningStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Earning" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
      findOne: sandbox.stub().resolves({ getData: () => fakeData }),
      findAll: sandbox
        .stub()
        .resolves([
          { getData: () => ({ id: "1", name: "Item 1" }) },
          { getData: () => ({ id: "2", name: "Item 2" }) },
        ]),
      getCqrsJoins: sandbox.stub().resolves(),
    };

    getEarningAggById = proxyquire(
      "../../../../../src/db-layer/main/Earning/utils/getEarningAggById",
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
        },
        sequelize: { Op },
      },
    );
  });

  afterEach(() => sandbox.restore());

  describe("getEarningAggById", () => {
    it("should return getData() with includes for single ID", async () => {
      const result = await getEarningAggById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(EarningStub.findOne);
      sinon.assert.calledOnce(EarningStub.getCqrsJoins);
    });

    it("should return mapped getData() for array of IDs", async () => {
      const result = await getEarningAggById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(EarningStub.findAll);
      sinon.assert.calledOnce(EarningStub.getCqrsJoins);
    });

    it("should return null if not found for single ID", async () => {
      EarningStub.findOne.resolves(null);
      const result = await getEarningAggById(fakeId);
      expect(result).to.equal(null);
    });

    it("should return empty array if input is array but no results", async () => {
      EarningStub.findAll.resolves([]);
      const result = await getEarningAggById(["nope"]);
      expect(result).to.deep.equal([]);
    });

    it("should return undefined if getData returns undefined in array items", async () => {
      EarningStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getEarningAggById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });

    it("should return undefined if getData returns undefined in single ID", async () => {
      EarningStub.findOne.resolves({ getData: () => undefined });
      const result = await getEarningAggById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should throw HttpServerError on unexpected error (findOne)", async () => {
      EarningStub.findOne.rejects(new Error("fail"));
      try {
        await getEarningAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingEarningAggById",
        );
        expect(err.details.message).to.equal("fail");
      }
    });

    it("should throw HttpServerError on unexpected error (findAll)", async () => {
      EarningStub.findAll.rejects(new Error("all fail"));
      try {
        await getEarningAggById(["1"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingEarningAggById",
        );
        expect(err.details.message).to.equal("all fail");
      }
    });

    it("should throw HttpServerError if getCqrsJoins fails", async () => {
      EarningStub.getCqrsJoins.rejects(new Error("joins fail"));
      try {
        await getEarningAggById(fakeId);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal(
          "errMsg_dbErrorWhenRequestingEarningAggById",
        );
        expect(err.details.message).to.equal("joins fail");
      }
    });
  });
});
