const MonetizationServiceMcpController = require("./MonetizationServiceMcpController");

module.exports = (name, routeName, params) => {
  const mcpController = new MonetizationServiceMcpController(
    name,
    routeName,
    params,
  );
  return mcpController;
};
