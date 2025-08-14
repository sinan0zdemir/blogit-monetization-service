const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { Op } = require("sequelize");

describe("getEarningById module", () => {
  let sandbox;
  let getEarningById;
  let EarningStub;

  const fakeId = "uuid-123";
  const fakeData = { id: fakeId, name: "Test Earning" };

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    EarningStub = {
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

    getEarningById = proxyquire(
      "../../../../../src/db-layer/main/Earning/utils/getEarningById",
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

  describe("getEarningById", () => {
    it("should return getData() for single ID", async () => {
      const result = await getEarningById(fakeId);
      expect(result).to.deep.equal(fakeData);
      sinon.assert.calledOnce(EarningStub.findOne);
      sinon.assert.calledWith(
        EarningStub.findOne,
        sinon.match.has("where", sinon.match.has("id", fakeId)),
      );
    });

    it("should return mapped getData() results for array of IDs", async () => {
      const result = await getEarningById(["1", "2"]);
      expect(result).to.deep.equal([
        { id: "1", name: "Item 1" },
        { id: "2", name: "Item 2" },
      ]);
      sinon.assert.calledOnce(EarningStub.findAll);
      sinon.assert.calledWithMatch(EarningStub.findAll, {
        where: { id: { [Op.in]: ["1", "2"] } },
      });
    });

    it("should return null if record not found (single ID)", async () => {
      EarningStub.findOne.resolves(null);
      const result = await getEarningById(fakeId);
      expect(result).to.be.null;
    });

    it("should return null if empty array returned from findAll", async () => {
      EarningStub.findAll.resolves([]);
      const result = await getEarningById(["a", "b"]);
      expect(result).to.deep.equal([]);
    });

    it("should wrap unexpected errors with HttpServerError (single ID)", async () => {
      EarningStub.findOne.rejects(new Error("DB failure"));
      try {
        await getEarningById("test");
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingEarningById");
        expect(err.details.message).to.equal("DB failure");
      }
    });

    it("should wrap unexpected errors with HttpServerError (array of IDs)", async () => {
      EarningStub.findAll.rejects(new Error("array failure"));
      try {
        await getEarningById(["fail"]);
        throw new Error("Expected HttpServerError");
      } catch (err) {
        expect(err.name).to.equal("HttpServerError");
        expect(err.message).to.equal("errMsg_dbErrorWhenRequestingEarningById");
        expect(err.details.message).to.equal("array failure");
      }
    });

    it("should return undefined if getData() returns undefined", async () => {
      EarningStub.findOne.resolves({ getData: () => undefined });
      const result = await getEarningById(fakeId);
      expect(result).to.be.undefined;
    });

    it("should return array of undefineds if getData() returns undefined per item", async () => {
      EarningStub.findAll.resolves([
        { getData: () => undefined },
        { getData: () => undefined },
      ]);
      const result = await getEarningById(["1", "2"]);
      expect(result).to.deep.equal([undefined, undefined]);
    });
  });
});
