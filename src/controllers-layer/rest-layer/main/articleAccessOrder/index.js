const express = require("express");

// ArticleAccessOrder Db Object Rest Api Router
const articleAccessOrderRouter = express.Router();

// add ArticleAccessOrder controllers

// getArticleAccessOrder controller
articleAccessOrderRouter.get(
  "/articleaccessorders/:articleAccessOrderId",
  require("./get-articleaccessorder"),
);
// createArticleAccessOrder controller
articleAccessOrderRouter.post(
  "/articleaccessorders",
  require("./create-articleaccessorder"),
);
// updateArticleAccessOrder controller
articleAccessOrderRouter.patch(
  "/articleaccessorders/:articleAccessOrderId",
  require("./update-articleaccessorder"),
);
// deleteArticleAccessOrder controller
articleAccessOrderRouter.delete(
  "/articleaccessorders/:articleAccessOrderId",
  require("./delete-articleaccessorder"),
);
// listArticleAccessOrders controller
articleAccessOrderRouter.get(
  "/articleaccessorders",
  require("./list-articleaccessorders"),
);
// checkoutstartArticleAccessOrder controller
articleAccessOrderRouter.patch(
  "/startcheckout/articleAccessOrder/:articleAccessOrderId",
  require("./checkoutstart-articleaccessorder"),
);
// checkoutcompleteArticleAccessOrder controller
articleAccessOrderRouter.patch(
  "/completecheckout/articleAccessOrder/:articleAccessOrderId",
  require("./checkoutcomplete-articleaccessorder"),
);
// checkoutrefreshArticleAccessOrder controller
articleAccessOrderRouter.patch(
  "/refreshcheckout/articleAccessOrder/:articleAccessOrderId",
  require("./checkoutrefresh-articleaccessorder"),
);

module.exports = articleAccessOrderRouter;
