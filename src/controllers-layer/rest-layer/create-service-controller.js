const MonetizationServiceRestController = require("./MonetizationServiceRestController");

module.exports = (name, routeName, req, res) => {
  const restController = new MonetizationServiceRestController(
    name,
    routeName,
    req,
    res,
  );
  return restController;
};
