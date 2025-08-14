const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

//For these tests to work we need to export GetArticleAccessOrderRestController also from file getarticleaccessorder.js
describe("GetArticleAccessOrderRestController", () => {
  let GetArticleAccessOrderRestController, getArticleAccessOrder;
  let GetArticleAccessOrderManagerStub, processRequestStub;
  let req, res, next;

  beforeEach(() => {
    req = { requestId: "req-456" };
    res = {
      status: sinon.stub().returnsThis(),
      send: sinon.stub(),
    };
    next = sinon.stub();

    // Stub for GetArticleAccessOrderManager constructor
    GetArticleAccessOrderManagerStub = sinon.stub();

    // Stub for processRequest inherited from RestController
    processRequestStub = sinon.stub();

    // Proxyquire module under test with mocks
    ({ GetArticleAccessOrderRestController, getArticleAccessOrder } =
      proxyquire(
        "../../../src/controllers-layer/rest-layer/main/articleAccessOrder/get-articleaccessorder.js",
        {
          serviceCommon: {
            HexaLogTypes: {},
            hexaLogger: { insertInfo: sinon.stub(), insertError: sinon.stub() },
          },
          managers: {
            GetArticleAccessOrderManager: GetArticleAccessOrderManagerStub,
          },
          "../../MonetizationServiceRestController": class {
            constructor(name, routeName, _req, _res, _next) {
              this.name = name;
              this.routeName = routeName;
              this._req = _req;
              this._res = _res;
              this._next = _next;
              this.processRequest = processRequestStub;
            }
          },
        },
      ));
  });

  afterEach(() => {
    sinon.restore();
  });

  describe("GetArticleAccessOrderRestController class", () => {
    it("should extend RestController with correct values", () => {
      const controller = new GetArticleAccessOrderRestController(
        req,
        res,
        next,
      );

      expect(controller.name).to.equal("getArticleAccessOrder");
      expect(controller.routeName).to.equal("getarticleaccessorder");
      expect(controller.dataName).to.equal("articleAccessOrder");
      expect(controller.crudType).to.equal("get");
      expect(controller.status).to.equal(200);
      expect(controller.httpMethod).to.equal("GET");
    });

    it("should create GetArticleAccessOrderManager in createApiManager()", () => {
      const controller = new GetArticleAccessOrderRestController(
        req,
        res,
        next,
      );
      controller._req = req;

      controller.createApiManager();

      expect(
        GetArticleAccessOrderManagerStub.calledOnceWithExactly(req, "rest"),
      ).to.be.true;
    });
  });

  describe("getArticleAccessOrder function", () => {
    it("should create instance and call processRequest", async () => {
      await getArticleAccessOrder(req, res, next);

      expect(processRequestStub.calledOnce).to.be.true;
    });
  });
});
