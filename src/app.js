/**
 * Application bootstrap: composes Models, Views, and StoreController.
 */
(function bootstrapStorefront() {
  const { Config, Helpers, Services, Models, Views, Controllers } =
    window.URDesigns;

  const dbService = new Services.DatabaseService(Config.firebase);

  const productModel = new Models.ProductModel(
    undefined,
    Config.categories,
    Config.adminConfig,
    dbService,
  );
  const cartModel = new Models.CartModel(Config.storageKey);

  const layoutView = new Views.LayoutView(Helpers);
  const catalogView = new Views.CatalogView(Helpers);
  const productModalView = new Views.ProductModalView(Helpers);
  const cartView = new Views.CartView(Helpers);

  const storeController = new Controllers.StoreController({
    config: Config,
    helpers: Helpers,
    productModel,
    cartModel,
    layoutView,
    catalogView,
    productModalView,
    cartView,
  });

  storeController.init();

  productModel.syncFromDatabase().then((catalogUpdated) => {
    if (catalogUpdated) {
      storeController.refreshCatalog();
    }
  });
})();
