const APP_CONFIG = {
  CLIENT_ID_PREFIX: "YOUR_CLIENT_ID_PREFIX",
  APPS_SCRIPT_DEPLOYMENT_ID: "YOUR_DEPLOYMENT_ID",
  STORAGE_KEY: "uk_logger_id_token"
};

APP_CONFIG.CLIENT_ID = APP_CONFIG.CLIENT_ID_PREFIX + ".apps." + "googleusercontent.com";
APP_CONFIG.WEB_APP_URL = "https://" + "script." + "google.com" + "/macros/s/" + APP_CONFIG.APPS_SCRIPT_DEPLOYMENT_ID + "/exec";
