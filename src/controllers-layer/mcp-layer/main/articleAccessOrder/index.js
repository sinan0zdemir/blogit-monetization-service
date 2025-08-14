module.exports = (headers) => {
  // ArticleAccessOrder Db Object Rest Api Router
  const articleAccessOrderMcpRouter = [];
  // getArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./get-articleaccessorder")(headers),
  );
  // createArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./create-articleaccessorder")(headers),
  );
  // updateArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./update-articleaccessorder")(headers),
  );
  // deleteArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./delete-articleaccessorder")(headers),
  );
  // listArticleAccessOrders controller
  articleAccessOrderMcpRouter.push(
    require("./list-articleaccessorders")(headers),
  );
  // checkoutstartArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./checkoutstart-articleaccessorder")(headers),
  );
  // checkoutcompleteArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./checkoutcomplete-articleaccessorder")(headers),
  );
  // checkoutrefreshArticleAccessOrder controller
  articleAccessOrderMcpRouter.push(
    require("./checkoutrefresh-articleaccessorder")(headers),
  );
  return articleAccessOrderMcpRouter;
};
