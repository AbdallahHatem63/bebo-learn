/* Nexora — countries & locales layer.
   Owns: the full country list with flags, the signup picker (account creation only, never on the login tab),
   the profile country settings with the server-enforced 30-day change window, and locale bootstrapping.

   Mount contract with index.html:
     NXCountry.mountSignup(container, {mode})   mode "up" (إنشاء حساب) shows the picker, "in" (دخول) clears it
     NXCountry.getSignupCountry()               -> "EG" | null — pass to auth-start as `country`
     NXCountry.mountProfile(container, {user, sb, onSaved})
     NXCountry.applyLocale(sb)                  -> call after login / session restore
*/
(function () {
  "use strict";
  /* Test mode chip: shown only while the test account (test.html) is active. */
  (function () {
    let on = false; try { on = localStorage.getItem("nx_test") === "1"; } catch (e) {}
    if (!on || /test\.html$/.test(location.pathname)) return;
    const mk = () => {
      if (document.getElementById("nxTestChip")) return;
      const d = document.createElement("div"); d.id = "nxTestChip"; d.dir = "rtl";
      d.style.cssText = "position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:2147483000;background:#facc15;color:#000;font:700 12px system-ui,Tahoma,sans-serif;padding:5px 12px;border-radius:999px;display:flex;gap:10px;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.4);white-space:nowrap";
      d.innerHTML = '<span>🧪 وضع الاختبار</span><a href="test.html" style="color:#000;text-decoration:underline">صفحة الاختبار</a><a href="#" id="nxTestOut" style="color:#000;text-decoration:underline">خروج</a>';
      document.body.appendChild(d);
      document.getElementById("nxTestOut").onclick = (e) => { e.preventDefault(); try { ["nx_test", "nx_test_p", "nx_country", "nx_lang"].forEach((k) => localStorage.removeItem(k)); } catch (x) {} location.href = "./"; };
    };
    if (document.body) mk(); else document.addEventListener("DOMContentLoaded", mk);
  })();

  /* The GitHub Pages copy has no /api and no shared accounts: send everyone to the full site. */
  if (/\.github\.io$/.test(location.hostname)) { location.replace("https://nexora-eg-web.vercel.app/" + location.search + location.hash); return; }
  const API = "https://nexora-eg-web.vercel.app/api/";
  const CACHE_KEY = "nx_country";

  /* [ISO code, Arabic name, English name] — every ISO 3166-1 alpha-2 entry. */
  const RAW = [
    ["AF", "أفغانستان", "Afghanistan"], ["AL", "ألبانيا", "Albania"], ["DZ", "الجزائر", "Algeria"],
    ["AS", "ساموا الأمريكية", "American Samoa"], ["AD", "أندورا", "Andorra"], ["AO", "أنغولا", "Angola"],
    ["AI", "أنغويلا", "Anguilla"], ["AQ", "القارة القطبية الجنوبية", "Antarctica"], ["AG", "أنتيغوا وباربودا", "Antigua and Barbuda"],
    ["AR", "الأرجنتين", "Argentina"], ["AM", "أرمينيا", "Armenia"], ["AW", "أروبا", "Aruba"],
    ["AU", "أستراليا", "Australia"], ["AT", "النمسا", "Austria"], ["AZ", "أذربيجان", "Azerbaijan"],
    ["BS", "الباهاما", "Bahamas"], ["BH", "البحرين", "Bahrain"], ["BD", "بنغلاديش", "Bangladesh"],
    ["BB", "بربادوس", "Barbados"], ["BY", "بيلاروسيا", "Belarus"], ["BE", "بلجيكا", "Belgium"],
    ["BZ", "بليز", "Belize"], ["BJ", "بنين", "Benin"], ["BM", "برمودا", "Bermuda"],
    ["BT", "بوتان", "Bhutan"], ["BO", "بوليفيا", "Bolivia"], ["BA", "البوسنة والهرسك", "Bosnia and Herzegovina"],
    ["BW", "بوتسوانا", "Botswana"], ["BV", "جزيرة بوفيه", "Bouvet Island"], ["BR", "البرازيل", "Brazil"],
    ["IO", "إقليم المحيط الهندي البريطاني", "British Indian Ocean Territory"], ["VG", "جزر العذراء البريطانية", "British Virgin Islands"],
    ["BN", "بروناي", "Brunei"], ["BG", "بلغاريا", "Bulgaria"], ["BF", "بوركينا فاسو", "Burkina Faso"],
    ["BI", "بوروندي", "Burundi"], ["CV", "الرأس الأخضر", "Cape Verde"], ["KH", "كمبوديا", "Cambodia"],
    ["CM", "الكاميرون", "Cameroon"], ["CA", "كندا", "Canada"], ["KY", "جزر كايمان", "Cayman Islands"],
    ["CF", "جمهورية أفريقيا الوسطى", "Central African Republic"], ["TD", "تشاد", "Chad"], ["CL", "تشيلي", "Chile"],
    ["CN", "الصين", "China"], ["CX", "جزيرة الكريسماس", "Christmas Island"], ["CC", "جزر كوكوس", "Cocos Islands"],
    ["CO", "كولومبيا", "Colombia"], ["KM", "جزر القمر", "Comoros"], ["CK", "جزر كوك", "Cook Islands"],
    ["CR", "كوستاريكا", "Costa Rica"], ["HR", "كرواتيا", "Croatia"], ["CU", "كوبا", "Cuba"],
    ["CW", "كوراساو", "Curaçao"], ["CY", "قبرص", "Cyprus"], ["CZ", "التشيك", "Czechia"],
    ["CD", "الكونغو الديمقراطية", "DR Congo"], ["DK", "الدنمارك", "Denmark"], ["DJ", "جيبوتي", "Djibouti"],
    ["DM", "دومينيكا", "Dominica"], ["DO", "جمهورية الدومينيكان", "Dominican Republic"], ["EC", "الإكوادور", "Ecuador"],
    ["EG", "مصر", "Egypt"], ["SV", "السلفادور", "El Salvador"], ["GQ", "غينيا الاستوائية", "Equatorial Guinea"],
    ["ER", "إريتريا", "Eritrea"], ["EE", "إستونيا", "Estonia"], ["SZ", "إسواتيني", "Eswatini"],
    ["ET", "إثيوبيا", "Ethiopia"], ["FK", "جزر فوكلاند", "Falkland Islands"], ["FO", "جزر فارو", "Faroe Islands"],
    ["FJ", "فيجي", "Fiji"], ["FI", "فنلندا", "Finland"], ["FR", "فرنسا", "France"],
    ["GF", "غويانا الفرنسية", "French Guiana"], ["PF", "بولينيزيا الفرنسية", "French Polynesia"], ["GA", "الغابون", "Gabon"],
    ["GM", "غامبيا", "Gambia"], ["GE", "جورجيا", "Georgia"], ["DE", "ألمانيا", "Germany"],
    ["GH", "غانا", "Ghana"], ["GI", "جبل طارق", "Gibraltar"], ["GR", "اليونان", "Greece"],
    ["GL", "غرينلاند", "Greenland"], ["GD", "غرينادا", "Grenada"], ["GP", "غوادلوب", "Guadeloupe"],
    ["GU", "غوام", "Guam"], ["GT", "غواتيمالا", "Guatemala"], ["GG", "غيرنزي", "Guernsey"],
    ["GN", "غينيا", "Guinea"], ["GW", "غينيا بيساو", "Guinea-Bissau"], ["GY", "غيانا", "Guyana"],
    ["HT", "هايتي", "Haiti"], ["HN", "هندوراس", "Honduras"], ["HK", "هونغ كونغ", "Hong Kong"],
    ["HU", "المجر", "Hungary"], ["IS", "آيسلندا", "Iceland"], ["IN", "الهند", "India"],
    ["ID", "إندونيسيا", "Indonesia"], ["IR", "إيران", "Iran"], ["IQ", "العراق", "Iraq"],
    ["IE", "أيرلندا", "Ireland"], ["IM", "جزيرة مان", "Isle of Man"], ["IL", "إسرائيل", "Israel"],
    ["IT", "إيطاليا", "Italy"], ["CI", "ساحل العاج", "Ivory Coast"], ["JM", "جامايكا", "Jamaica"],
    ["JP", "اليابان", "Japan"], ["JE", "جيرزي", "Jersey"], ["JO", "الأردن", "Jordan"],
    ["KZ", "كازاخستان", "Kazakhstan"], ["KE", "كينيا", "Kenya"], ["KI", "كيريباتي", "Kiribati"],
    ["XK", "كوسوفو", "Kosovo"], ["KW", "الكويت", "Kuwait"], ["KG", "قيرغيزستان", "Kyrgyzstan"],
    ["LA", "لاوس", "Laos"], ["LV", "لاتفيا", "Latvia"], ["LB", "لبنان", "Lebanon"],
    ["LS", "ليسوتو", "Lesotho"], ["LR", "ليبيريا", "Liberia"], ["LY", "ليبيا", "Libya"],
    ["LI", "ليختنشتاين", "Liechtenstein"], ["LT", "ليتوانيا", "Lithuania"], ["LU", "لوكسمبورغ", "Luxembourg"],
    ["MO", "ماكاو", "Macau"], ["MG", "مدغشقر", "Madagascar"], ["MW", "مالاوي", "Malawi"],
    ["MY", "ماليزيا", "Malaysia"], ["MV", "المالديف", "Maldives"], ["ML", "مالي", "Mali"],
    ["MT", "مالطا", "Malta"], ["MH", "جزر مارشال", "Marshall Islands"], ["MQ", "مارتينيك", "Martinique"],
    ["MR", "موريتانيا", "Mauritania"], ["MU", "موريشيوس", "Mauritius"], ["YT", "مايوت", "Mayotte"],
    ["MX", "المكسيك", "Mexico"], ["FM", "ميكرونيزيا", "Micronesia"], ["MD", "مولدوفا", "Moldova"],
    ["MC", "موناكو", "Monaco"], ["MN", "منغوليا", "Mongolia"], ["ME", "الجبل الأسود", "Montenegro"],
    ["MS", "مونتسرات", "Montserrat"], ["MA", "المغرب", "Morocco"], ["MZ", "موزمبيق", "Mozambique"],
    ["MM", "ميانمار", "Myanmar"], ["NA", "ناميبيا", "Namibia"], ["NR", "ناورو", "Nauru"],
    ["NP", "نيبال", "Nepal"], ["NL", "هولندا", "Netherlands"], ["NC", "كاليدونيا الجديدة", "New Caledonia"],
    ["NZ", "نيوزيلندا", "New Zealand"], ["NI", "نيكاراغوا", "Nicaragua"], ["NE", "النيجر", "Niger"],
    ["NG", "نيجيريا", "Nigeria"], ["NU", "نيوي", "Niue"], ["NF", "جزيرة نورفولك", "Norfolk Island"],
    ["KP", "كوريا الشمالية", "North Korea"], ["MK", "مقدونيا الشمالية", "North Macedonia"], ["MP", "جزر ماريانا الشمالية", "Northern Mariana Islands"],
    ["NO", "النرويج", "Norway"], ["OM", "عُمان", "Oman"], ["PK", "باكستان", "Pakistan"],
    ["PW", "بالاو", "Palau"], ["PS", "فلسطين", "Palestine"], ["PA", "بنما", "Panama"],
    ["PG", "بابوا غينيا الجديدة", "Papua New Guinea"], ["PY", "باراغواي", "Paraguay"], ["PE", "بيرو", "Peru"],
    ["PH", "الفلبين", "Philippines"], ["PN", "جزر بيتكيرن", "Pitcairn Islands"], ["PL", "بولندا", "Poland"],
    ["PT", "البرتغال", "Portugal"], ["PR", "بورتوريكو", "Puerto Rico"], ["QA", "قطر", "Qatar"],
    ["CG", "جمهورية الكونغو", "Republic of the Congo"], ["RE", "ريونيون", "Réunion"], ["RO", "رومانيا", "Romania"],
    ["RU", "روسيا", "Russia"], ["RW", "رواندا", "Rwanda"], ["BL", "سان بارتليمي", "Saint Barthélemy"],
    ["SH", "سانت هيلينا", "Saint Helena"], ["KN", "سانت كيتس ونيفيس", "Saint Kitts and Nevis"], ["LC", "سانت لوسيا", "Saint Lucia"],
    ["MF", "سان مارتن", "Saint Martin"], ["PM", "سان بيير وميكلون", "Saint Pierre and Miquelon"], ["VC", "سانت فنسنت والغرينادين", "Saint Vincent and the Grenadines"],
    ["WS", "ساموا", "Samoa"], ["SM", "سان مارينو", "San Marino"], ["ST", "ساو تومي وبرينسيبي", "São Tomé and Príncipe"],
    ["SA", "السعودية", "Saudi Arabia"], ["SN", "السنغال", "Senegal"], ["RS", "صربيا", "Serbia"],
    ["SC", "سيشل", "Seychelles"], ["SL", "سيراليون", "Sierra Leone"], ["SG", "سنغافورة", "Singapore"],
    ["SX", "سينت مارتن", "Sint Maarten"], ["SK", "سلوفاكيا", "Slovakia"], ["SI", "سلوفينيا", "Slovenia"],
    ["SB", "جزر سليمان", "Solomon Islands"], ["SO", "الصومال", "Somalia"], ["ZA", "جنوب أفريقيا", "South Africa"],
    ["KR", "كوريا الجنوبية", "South Korea"], ["SS", "جنوب السودان", "South Sudan"], ["ES", "إسبانيا", "Spain"],
    ["LK", "سريلانكا", "Sri Lanka"], ["SD", "السودان", "Sudan"], ["SR", "سورينام", "Suriname"],
    ["SJ", "سفالبارد ويان ماين", "Svalbard and Jan Mayen"], ["SE", "السويد", "Sweden"], ["CH", "سويسرا", "Switzerland"],
    ["SY", "سوريا", "Syria"], ["TW", "تايوان", "Taiwan"], ["TJ", "طاجيكستان", "Tajikistan"],
    ["TZ", "تنزانيا", "Tanzania"], ["TH", "تايلاند", "Thailand"], ["TL", "تيمور الشرقية", "Timor-Leste"],
    ["TG", "توغو", "Togo"], ["TK", "توكيلاو", "Tokelau"], ["TO", "تونغا", "Tonga"],
    ["TT", "ترينيداد وتوباغو", "Trinidad and Tobago"], ["TN", "تونس", "Tunisia"], ["TR", "تركيا", "Turkey"],
    ["TM", "تركمانستان", "Turkmenistan"], ["TC", "جزر توركس وكايكوس", "Turks and Caicos Islands"], ["TV", "توفالو", "Tuvalu"],
    ["VI", "جزر العذراء الأمريكية", "U.S. Virgin Islands"], ["UG", "أوغندا", "Uganda"], ["UA", "أوكرانيا", "Ukraine"],
    ["AE", "الإمارات", "United Arab Emirates"], ["GB", "بريطانيا", "United Kingdom"], ["US", "أمريكا", "United States"],
    ["UY", "أوروغواي", "Uruguay"], ["UZ", "أوزبكستان", "Uzbekistan"], ["VU", "فانواتو", "Vanuatu"],
    ["VA", "الفاتيكان", "Vatican City"], ["VE", "فنزويلا", "Venezuela"], ["VN", "فيتنام", "Vietnam"],
    ["WF", "واليس وفوتونا", "Wallis and Futuna"], ["EH", "الصحراء الغربية", "Western Sahara"], ["YE", "اليمن", "Yemen"],
    ["ZM", "زامبيا", "Zambia"], ["ZW", "زيمبابوي", "Zimbabwe"], ["AX", "جزر أولاند", "Åland Islands"],
    ["BQ", "هولندا الكاريبية", "Caribbean Netherlands"], ["TF", "الأقاليم الجنوبية الفرنسية", "French Southern Territories"],
    ["HM", "جزيرة هيرد وجزر ماكدونالد", "Heard and McDonald Islands"], ["GS", "جورجيا الجنوبية وجزر ساندويتش الجنوبية", "South Georgia"], ["UM", "جزر الولايات المتحدة النائية", "U.S. Minor Outlying Islands"],
  ];

  /* Country -> locale. Egyptian is the base content dialect; anything without its own locale yet falls back
     to Egyptian for Arabic speakers and to English for the rest, until more locales are added. */
  const GROUPS = {
    "ar-eg": "EG SD SO DJ KM TD EH",
    "ar-gulf": "SA AE KW QA BH OM YE",
    "ar-sham": "SY LB JO PS IQ",
    "ar-maghreb": "MA DZ TN LY MR",
    en: "GB US IE CA AU NZ",
  };
  const CC_LOCALE = {};
  Object.keys(GROUPS).forEach((loc) => GROUPS[loc].split(" ").forEach((cc) => (CC_LOCALE[cc] = loc)));
  const ARAB = new Set("EG SD SO DJ KM TD EH SA AE KW QA BH OM YE SY LB JO PS IQ MA DZ TN LY MR".split(" "));
  const localeFor = (cc) => CC_LOCALE[cc] || (ARAB.has(cc) ? "ar-eg" : "en");

  const flag = (cc) => String(cc).toUpperCase().replace(/./g, (c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65));
  const byCc = {};
  const LIST = RAW.map(([cc, ar, en]) => (byCc[cc] = { cc, ar, en, flag: flag(cc) }));

  /* UI strings: Egyptian fallback lives here so the picker works even before the locale files load;
     locales/*.js override them through NXI18N. */
  const BUILTIN = {
    "country.label": "دولتك",
    "country.pick": "اختار دولتك",
    "country.search": "دوّر باسم الدولة...",
    "country.required": "اختار دولتك الأول.",
    "country.current": "الدولة",
    "country.change": "تغيير الدولة",
    "country.save": "حفظ",
    "country.cancel": "إلغاء",
    "country.saving": "بيتحفظ...",
    "country.saved": "اتحفظت ✅ الواجهة هتتكلم بلهجة بلدك، ودروس البرمجة بتترجم تدريجيًا.",
    "country.cooldown": "تقدر تغيّر دولتك مرة كل ٣٠ يوم. أقرب تغيير مسموح: {date}",
    "country.note": "الواجهة بتتكلم بلهجة بلدك، ودروس البرمجة بتترجم تدريجيًا.",
    "country.error": "حصلت مشكلة، جرّب تاني.",
    "country.login_needed": "سجّل دخولك الأول عشان تغيّر دولتك.",
  };
  const t = (key, vars) => {
    let s = (window.NXI18N && window.NXI18N.t(key)) || BUILTIN[key] || key;
    if (vars) Object.keys(vars).forEach((k) => (s = s.replace("{" + k + "}", vars[k])));
    return s;
  };
  const fmtDate = (iso) => {
    try {
      const loc = (window.NXI18N && window.NXI18N.get()) || "ar-eg";
      return new Date(iso).toLocaleDateString(loc === "en" ? "en-GB" : "ar-EG", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return String(iso).slice(0, 10); }
  };

  /* Best guess for a first-time visitor, from the browser language. */
  function guess() {
    try {
      const m = /[-_]([A-Za-z]{2})\b/.exec(navigator.language || "");
      if (m && byCc[m[1].toUpperCase()]) return m[1].toUpperCase();
    } catch (e) {}
    return "EG";
  }

  const css = `
  .nxc-box{position:relative;text-align:start;margin:10px 0}
  .nxc-btn{display:flex;align-items:center;gap:10px;width:100%;padding:13px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font:inherit;cursor:pointer}
  .nxc-btn .nxc-fl{font-size:22px;line-height:1}
  .nxc-btn .nxc-nm{flex:1}
  .nxc-btn .nxc-ar{opacity:.5}
  .nxc-pop{position:absolute;z-index:60;inset-inline:0;top:calc(100% + 6px);max-height:280px;display:flex;flex-direction:column;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:#171b23;box-shadow:0 18px 40px rgba(0,0,0,.5);overflow:hidden}
  .nxc-pop input{padding:12px 16px;border:0;border-bottom:1px solid rgba(255,255,255,.1);background:transparent;color:inherit;font:inherit;outline:none}
  .nxc-list{overflow-y:auto;max-height:220px}
  .nxc-it{display:flex;align-items:center;gap:10px;width:100%;padding:10px 16px;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:start}
  .nxc-it:hover,.nxc-it.on{background:rgba(124,245,198,.12)}
  .nxc-it .nxc-fl{font-size:20px}
  .nxc-empty{padding:14px;text-align:center;opacity:.6}
  .nxc-lab{display:block;margin:14px 0 6px;font-weight:700}
  .nxc-hint{margin:6px 0 0;font-size:13px;opacity:.65}
  .nxc-err{margin:8px 0 0;font-size:14px;color:#ff8a8a}
  .nxc-ok{margin:8px 0 0;font-size:14px;color:#7cf5c6}
  .nxc-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .nxc-mini{padding:10px 18px;border-radius:12px;border:1px solid rgba(124,245,198,.45);background:transparent;color:var(--accent,#7cf5c6);font:inherit;font-weight:700;cursor:pointer}
  .nxc-mini[disabled]{opacity:.5;cursor:default}
  /* Arabic lesson/exercise content stays RTL even when the interface locale is English: index.html marks those containers with data-nx-content */
  [data-nx-content]{direction:rtl;text-align:right}
  `;
  let styled = false;
  function ensureStyle() {
    if (styled) return;
    styled = true;
    const s = document.createElement("style");
    s.id = "nxc-style";
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* Searchable picker. Returns {el, get, set}. */
  function picker(selected, onPick) {
    ensureStyle();
    const box = document.createElement("div");
    box.className = "nxc-box";
    let cur = selected && byCc[selected] ? selected : null;
    let open = false;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nxc-btn";
    const pop = document.createElement("div");
    pop.className = "nxc-pop";
    pop.style.display = "none";
    const inp = document.createElement("input");
    inp.type = "text";
    const listEl = document.createElement("div");
    listEl.className = "nxc-list";
    pop.append(inp, listEl);
    box.append(btn, pop);

    const paintBtn = () => {
      const c = cur && byCc[cur];
      btn.innerHTML = c
        ? `<span class="nxc-fl">${c.flag}</span><span class="nxc-nm">${c.ar}</span><span class="nxc-ar">▾</span>`
        : `<span class="nxc-nm" style="opacity:.6">${t("country.pick")}</span><span class="nxc-ar">▾</span>`;
    };
    const paintList = (q) => {
      const needle = (q || "").trim().toLowerCase();
      const items = LIST.filter((c) => !needle || c.ar.includes(needle) || c.en.toLowerCase().includes(needle) || c.cc.toLowerCase() === needle);
      listEl.innerHTML = items.length
        ? items.map((c) => `<button type="button" class="nxc-it${c.cc === cur ? " on" : ""}" data-cc="${c.cc}"><span class="nxc-fl">${c.flag}</span><span>${c.ar}</span><span style="opacity:.5;font-size:12px">${c.en}</span></button>`).join("")
        : `<div class="nxc-empty">—</div>`;
    };
    const close = () => { open = false; pop.style.display = "none"; };
    const show = () => { open = true; pop.style.display = "flex"; inp.value = ""; paintList(""); inp.focus(); };
    btn.addEventListener("click", () => (open ? close() : show()));
    inp.addEventListener("input", () => paintList(inp.value));
    inp.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    listEl.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cc]");
      if (!b) return;
      cur = b.getAttribute("data-cc");
      paintBtn();
      close();
      if (onPick) onPick(cur);
    });
    document.addEventListener("click", (e) => { if (open && !box.contains(e.target)) close(); });
    paintBtn();
    return { el: box, get: () => cur, set: (cc) => { cur = byCc[cc] ? cc : null; paintBtn(); } };
  }

  /* ---------- signup mount ---------- */
  let signupPick = null;
  function mountSignup(container, opts) {
    const mode = opts && opts.mode;
    container.innerHTML = "";
    signupPick = null;
    if (mode !== "up") return; // login tab stays email + password only
    const lab = document.createElement("label");
    lab.className = "nxc-lab";
    lab.textContent = t("country.label");
    signupPick = picker(guess(), null);
    const hint = document.createElement("p");
    hint.className = "nxc-hint";
    hint.textContent = t("country.note");
    container.append(lab, signupPick.el, hint);
  }
  const getSignupCountry = () => (signupPick ? signupPick.get() : null);

  /* ---------- server calls ---------- */
  async function call(sb, body) {
    /* Test account (test.html): everything is local, no server, no 30-day limit. */
    let testMode = false; try { testMode = localStorage.getItem("nx_test") === "1"; } catch (e) {}
    if (testMode) {
      let cc = ""; try { cc = localStorage.getItem(CACHE_KEY) || "EG"; } catch (e) {}
      if (body.action === "set") { if (!byCc[body.country]) return { ok: false, error: "bad" }; cc = body.country; try { localStorage.setItem(CACHE_KEY, cc); } catch (e) {} }
      return { ok: true, country: cc, can_change: true, next_allowed: null };
    }
    const { data } = await sb.auth.getSession();
    const tok = data && data.session && data.session.access_token;
    if (!tok) return { ok: false, error: "auth" };
    const localFallback = () => {
      let cc = ""; try { cc = localStorage.getItem(CACHE_KEY) || "EG"; } catch (e) {}
      if (body.action === "set" && byCc[body.country]) { cc = body.country; try { localStorage.setItem(CACHE_KEY, cc); } catch (e) {} }
      return { ok: true, country: cc, can_change: true, next_allowed: null, local: true };
    };
    try {
      const r = await fetch(API + "country", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok },
        body: JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      return r.ok && j.ok ? j : { ...j, ok: false };
    } catch (e) { return localFallback(); }
  }

  /* ---------- profile mount ---------- */
  async function mountProfile(container, opts) {
    const { user, sb, onSaved } = opts || {};
    ensureStyle();
    container.innerHTML = "";
    if (!user || !sb) {
      container.innerHTML = `<p class="nxc-hint">${t("country.login_needed")}</p>`;
      return;
    }
    const card = document.createElement("div");
    card.innerHTML = `<p class="nxc-hint">...</p>`;
    container.appendChild(card);

    const st = await call(sb, { action: "get" });
    card.innerHTML = "";
    if (!st.ok) {
      card.innerHTML = `<p class="nxc-err">${t("country.error")}</p>`;
      return;
    }
    if (st.country) { try { localStorage.setItem(CACHE_KEY, st.country); } catch (e) {} }

    const render = () => {
      card.innerHTML = "";
      const c = st.country && byCc[st.country];
      const row = document.createElement("div");
      row.className = "nxc-row";
      row.innerHTML = `<span class="nxc-fl" style="font-size:26px">${c ? c.flag : "🌍"}</span>
        <span style="flex:1"><b>${c ? c.ar : t("country.pick")}</b><br><span class="nxc-hint">${t("country.note")}</span></span>`;
      card.appendChild(row);

      if (!st.can_change && st.next_allowed) {
        const p = document.createElement("p");
        p.className = "nxc-hint";
        p.textContent = t("country.cooldown", { date: fmtDate(st.next_allowed) });
        card.appendChild(p);
        return;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nxc-mini";
      btn.textContent = t("country.change");
      row.appendChild(btn);
      btn.addEventListener("click", () => {
        card.innerHTML = "";
        const pk = picker(st.country, null);
        const row2 = document.createElement("div");
        row2.className = "nxc-row";
        const save = document.createElement("button");
        save.type = "button";
        save.className = "nxc-mini";
        save.textContent = t("country.save");
        const cancel = document.createElement("button");
        cancel.type = "button";
        cancel.className = "nxc-mini";
        cancel.style.borderColor = "rgba(255,255,255,.2)";
        cancel.style.color = "inherit";
        cancel.textContent = t("country.cancel");
        const msg = document.createElement("p");
        row2.append(save, cancel);
        card.append(pk.el, row2, msg);
        cancel.addEventListener("click", render);
        save.addEventListener("click", async () => {
          const cc = pk.get();
          if (!cc) { msg.className = "nxc-err"; msg.textContent = t("country.required"); return; }
          save.disabled = true;
          save.textContent = t("country.saving");
          const r = await call(sb, { action: "set", country: cc });
          if (!r.ok) {
            save.disabled = false;
            save.textContent = t("country.save");
            msg.className = "nxc-err";
            msg.textContent = r.error === "cooldown" && r.next_allowed ? t("country.cooldown", { date: fmtDate(r.next_allowed) }) : t("country.error");
            return;
          }
          st.country = r.country;
          st.can_change = r.can_change;
          st.next_allowed = r.next_allowed;
          try { localStorage.setItem(CACHE_KEY, r.country); } catch (e) {}
          applyLocaleToPage(r.country);
          msg.className = "nxc-ok";
          msg.textContent = t("country.saved");
          setTimeout(render, 1200);
          if (onSaved) onSaved(r.country);
        });
      });
    };
    render();
  }

  /* ---------- locale boot ---------- */
  function applyLocaleToPage(cc) {
    const loc = localeFor(cc || "EG");
    if (window.NXI18N) window.NXI18N.set(loc);
    const rtl = loc !== "en";
    if (window.NXLang) { window.NXLang.applyDir(); window.NXLang.recheck && window.NXLang.recheck(); return loc; }
    document.documentElement.lang = loc;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    return loc;
  }
  async function applyLocale(sb) {
    let cc = null;
    try { cc = localStorage.getItem(CACHE_KEY); } catch (e) {}
    if (sb) {
      const st = await call(sb, { action: "get" });
      if (st.ok) {
        cc = st.country;
        if (cc) { try { localStorage.setItem(CACHE_KEY, cc); } catch (e) {} }
      }
    }
    return applyLocaleToPage(cc);
  }

  window.NXCountry = {
    list: LIST,
    flag,
    localeFor,
    name: (cc) => (byCc[cc] ? byCc[cc].ar : cc),
    mountSignup,
    getSignupCountry,
    mountProfile,
    applyLocale,
    /* Lesson/exercise/exam text is Arabic for every locale right now: its containers keep dir=rtl via the
       data-nx-content attribute (styled above), whatever the interface direction is. */
    contentDir: () => "rtl",
  };
})();
