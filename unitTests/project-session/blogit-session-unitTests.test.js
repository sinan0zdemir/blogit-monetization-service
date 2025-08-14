const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");
const { NotAuthorizedError } = require("common");

describe("blogit-session", () => {
  beforeEach(() => {
    InstanceSession = proxyquire("../../src/project-session/blogit-session", {
      common: {
        hexaLogger: { log: sinon.stub() },
      },
      "../../src/project-session/hexa-auth": class {
        getBearerToken = sinon.stub();
        getCookieToken = sinon.stub();
      },
    });

    instance = new InstanceSession();
    instance.session = {}; // default dummy session
  });
});
