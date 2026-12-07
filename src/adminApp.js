/**
 * Admin Panel bootstrap: composes Models, AdminView, and AdminController
 * for the standalone admin.html page.
 */
(function bootstrapAdminPanel() {
  const { Config, Helpers, Services, Models, Views, Controllers } =
    window.URDesigns;

  const dbService = new Services.DatabaseService(Config.firebase);
  const productModel = new Models.ProductModel(
    undefined,
    Config.categories,
    Config.adminConfig,
    dbService,
  );
  const adminModel = new Models.AdminModel(
    Config.adminConfig,
    Helpers,
    dbService,
  );
  const adminView = new Views.AdminView(Helpers);

  const adminController = new Controllers.AdminController({
    config: Config,
    helpers: Helpers,
    adminModel,
    productModel,
    adminView,
  });

  adminController.init();

  Promise.all([
    productModel.syncFromDatabase(),
    adminModel.syncFromDatabase(),
  ]).then(([catalogUpdated]) => {
    if (catalogUpdated && adminModel.isLoggedIn()) {
      adminController.renderDashboard();
    }
  });
})();
