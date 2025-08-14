const { NotAuthenticatedError, ForbiddenError } = require("common");
const { hexaLogger } = require("common");
const HexaAuth = require("./hexa-auth");

class BlogitSession extends HexaAuth {
  constructor() {
    super();
    this.ROLES = {};

    this.projectName = "blogit";
    this.projectCodename = "blogit";
    this.isJWT = true;
    this.isJWTAuthRSA = true;
    this.isRemoteAuth = false;
    this.useRemoteSession = false;
  }
}

module.exports = BlogitSession;
