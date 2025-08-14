const mainRouters = require("./main");
const sessionRouter = require("./session-router");
module.exports = {
  ...mainRouters,
  MonetizationServiceRestController: require("./MonetizationServiceRestController"),
  ...sessionRouter,
};
