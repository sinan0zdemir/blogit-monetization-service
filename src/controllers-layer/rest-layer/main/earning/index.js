const express = require("express");

// Earning Db Object Rest Api Router
const earningRouter = express.Router();

// add Earning controllers

// getEarning controller
earningRouter.get("/earnings/:earningId", require("./get-earning"));
// createEarning controller
earningRouter.post("/earnings", require("./create-earning"));
// updateEarning controller
earningRouter.patch("/earnings/:earningId", require("./update-earning"));
// deleteEarning controller
earningRouter.delete("/earnings/:earningId", require("./delete-earning"));
// listEarnings controller
earningRouter.get("/earnings", require("./list-earnings"));

module.exports = earningRouter;
