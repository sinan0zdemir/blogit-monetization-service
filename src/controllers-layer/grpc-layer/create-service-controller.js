const MonetizationServiceGrpcController = require("./MonetizationServiceGrpcController");

module.exports = (name, routeName, call, callback) => {
  const grpcController = new MonetizationServiceGrpcController(
    name,
    routeName,
    call,
    callback,
  );
  return grpcController;
};
