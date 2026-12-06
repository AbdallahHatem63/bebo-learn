/* Nexora — tiny i18n engine. Locale files register their dictionary here; country-settings.js picks
   the locale from the user's saved country. Fallback chain: active locale -> ar-eg -> the key itself.
   Adding a language later = one new file that calls NXI18N.register("xx", {...}) plus a line in GROUPS
   inside country-settings.js. No rebuild of anything else. */
(function () {
  "use strict";
  const dicts = {};
  let current = "ar-eg";
  const BASE = "ar-eg";
  window.NXI18N = {
    register(locale, dict) {
      dicts[locale] = Object.assign(dicts[locale] || {}, dict);
    },
    set(locale) {
      if (locale && dicts[locale]) current = locale;
      else if (locale) dicts[locale] = dicts[locale] || {}; // reserved locale, content not translated yet: falls back per t()
      if (locale) current = locale;
    },
    get() {
      return current;
    },
    t(key) {
      const d = dicts[current];
      if (d && d[key] != null) return d[key];
      const b = dicts[BASE];
      if (b && b[key] != null) return b[key];
      return null; // callers (country-settings.js) keep their own last-resort strings
    },
    dir(locale) {
      return (locale || current) === "en" ? "ltr" : "rtl";
    },
  };
})();
