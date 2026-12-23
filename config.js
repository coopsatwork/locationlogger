const APP_CONFIG = {
  CLIENT_ID_PREFIX: "342927820046-onl0i1f8nu8km5mpdfrdoaiurke255pu",
  APPS_SCRIPT_DEPLOYMENT_ID: "AKfycbyJB2oDnYTmGQ_qWUR187Xn2uNwXuFBJwqKlTa-RX-M_JV8Gl81RJWSE5Qja5PrPI2E",
  STORAGE_KEY: "uk_logger_id_token"
};

APP_CONFIG.CLIENT_ID = APP_CONFIG.CLIENT_ID_PREFIX + ".apps." + "googleusercontent.com";
APP_CONFIG.WEB_APP_URL = "https://" + "script." + "google.com" + "/macros/s/" + APP_CONFIG.APPS_SCRIPT_DEPLOYMENT_ID + "/exec";
