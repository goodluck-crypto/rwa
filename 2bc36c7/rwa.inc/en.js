(function() {
  var template = "<style></style>";
  var js = "\n console.error(\"[Cookie Information] Your account has been deactivated. Reactivate your account by updating the payment method or by contacting us.\");";
  var showBannerMethod = "showCookieBanner";
  var hideBannerMethod = "hideCookieBanner";
  var showDetailsText = "Show details";
  var hideDetailsText = "Hide details";
  var website = "rwa.inc";
  var domains = "rwa.inc";
  var categories = "cookie_cat_necessary,cookie_cat_functional,cookie_cat_statistic,cookie_cat_marketing,cookie_cat_unclassified";
  var consentVersionId = "362aa570-1a3e-42bf-a3b9-88f02b576701";
  var websiteId = "Nro6N6dyo0";
  var consentSharing = false;
  CookieInformation.initializeBanner(
    template,
    js,
    showBannerMethod,
    hideBannerMethod,
    showDetailsText,
    hideDetailsText,
    website,
    domains,
    categories,
    consentVersionId,
    websiteId,
    consentSharing
  );
})();
