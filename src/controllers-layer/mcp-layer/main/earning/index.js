module.exports = (headers) => {
  // Earning Db Object Rest Api Router
  const earningMcpRouter = [];
  // getEarning controller
  earningMcpRouter.push(require("./get-earning")(headers));
  // createEarning controller
  earningMcpRouter.push(require("./create-earning")(headers));
  // updateEarning controller
  earningMcpRouter.push(require("./update-earning")(headers));
  // deleteEarning controller
  earningMcpRouter.push(require("./delete-earning")(headers));
  // listEarnings controller
  earningMcpRouter.push(require("./list-earnings")(headers));
  return earningMcpRouter;
};
