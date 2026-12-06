/* كورس الباك إند الكامل لنيكسورا — ملف بيانات واحد، بيتحمّل عند الطلب. */
window.NX_BACKEND_COURSE = {
 "id": "backend-complete",
 "version": 1,
 "name": "Backend",
 "title": "الباك إند من الصفر: Node وExpress وSQL",
 "subtitle": "كورس واحد متصل: Node وnpm، Express والمسارات والـmiddleware، REST، قواعد بيانات SQL، node-postgres، المصادقة، الأمان، النشر، ومشروع API كامل",
 "description": "كورس باك إند كامل بالمصري: ٦٠ درس متسلسل من Node وحلقة الأحداث لحد Express والمسارات والـmiddleware وREST وقواعد البيانات SQL والمصادقة والجلسات وJWT والأمان والنشر، مع تمرينين وسؤالين تثبيت لكل درس، وامتحان نهائي بنسبة نجاح ٨٠٪.",
 "lang": "backend",
 "level": "من الصفر",
 "passRate": 0.8,
 "projectLesson": 60,
 "progressPrefix": "backend-v1/",
 "sources": [
  {
   "label": "Node.js — Docs",
   "url": "https://nodejs.org/docs/latest/api/"
  },
  {
   "label": "Express — Guide",
   "url": "https://expressjs.com/en/guide/routing.html"
  },
  {
   "label": "PostgreSQL — Documentation",
   "url": "https://www.postgresql.org/docs/current/"
  },
  {
   "label": "node-postgres (pg)",
   "url": "https://node-postgres.com/"
  },
  {
   "label": "OWASP — API Security Top 10",
   "url": "https://owasp.org/API-Security/editions/2023/en/0x00-header/"
  },
  {
   "label": "MDN — HTTP",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  }
 ],
 "lessons": [
  {
   "title": "يعني إيه Node.js",
   "goal": "تفهم مكان Node في تطبيق الويب.",
   "outcome": "تعرف إمتى الكود بيتنفذ على السيرفر وإمتى في المتصفح.",
   "sections": [
    [
     "الفكرة",
     "Node.js مش لغة، هو بيئة تشغيل بتشغل JavaScript بره المتصفح على محرك V8. اللي بيفرق إنه بيقدر يفتح ملفات ويستقبل اتصالات شبكة، وده اللي المتصفح بيمنعه لأسباب أمنية."
    ],
    [
     "السيرفر إيه",
     "السيرفر برنامج شغال على جهاز بيسمع على منفذ (port)، وكل طلب بيوصله بياخد رد: حالة وترويسات وجسم. أي طلب من المتصفح بيروح للسيرفر، والسيرفر بيقرر الرد."
    ],
    [
     "دورة الطلب",
     "الطلب بيدخل، بيتقرأ، بيتنفذ منطق، بيتبني رد، وبيتبعت. الفهم ده هو أساس كل درس جاي، سواء كتبت سيرفر خام أو Express."
    ],
    [
     "شغّله على جهازك",
     "ثبّت Node LTS من nodejs.org، وبعدها في مجلد فاضي: `node -v` و`npm -v`. المثال تحت بيحاكي دورة الطلب في المتصفح، وده لأن المعاينة ملهاش شبكة."
    ]
   ],
   "code": "// محاكاة دورة طلب واحد: من الاستقبال للرد\nfunction handle(request) {\n  const body = JSON.stringify({ ok: true, path: request.path });\n  return {\n    status: 200,\n    headers: { \"content-type\": \"application/json\", \"content-length\": body.length },\n    body\n  };\n}\n\nconst req = { method: \"GET\", path: \"/health\" };\nconst res = handle(req);\nconsole.log(\"الطلب:\", req.method, req.path);\nconsole.log(\"الحالة:\", res.status);\nconsole.log(\"الترويسات:\", res.headers[\"content-type\"]);\nconsole.log(\"الجسم:\", res.body);",
   "tasks": [
    {
     "prompt": "أضف مسار /time بيرجع الوقت الحالي.",
     "hint": "شرط على request.path.",
     "solution": "if (request.path === \"/time\") return { status: 200, headers: {}, body: String(Date.now()) };",
     "criteria": "الرد بيرجع رقم الوقت."
    },
    {
     "prompt": "أرجع 404 لأي مسار تاني.",
     "hint": "else بعد الشروط.",
     "solution": "return { status: 404, headers: {}, body: \"not found\" };",
     "criteria": "الحالة 404 بتظهر للمسار المجهول."
    }
   ],
   "checks": [
    "أعرف إن Node بيشغل JS على السيرفر.",
    "أعرف إن كل طلب له رد بحالة وترويسات وجسم."
   ],
   "questions": [
    [
     "Node.js إيه؟",
     [
      "بيئة تشغيل لـJavaScript",
      "متصفح",
      "لغة جديدة"
     ],
     0,
     "بيشغل JS على السيرفر بمحرك V8."
    ],
    [
     "الترويسات بتحدد إيه؟",
     [
      "نوع الرد وحجمه",
      "اسم الملف",
      "لون الصفحة"
     ],
     0,
     "الترويسات بتوصف الرد للمستقبل."
    ]
   ],
   "progressKey": "backend-v1/intro"
  },
  {
   "title": "حلقة الأحداث (event loop)",
   "goal": "تعرف ترتيب تنفيذ الكود غير المتزامن.",
   "outcome": "توقعات صحيحة لترتيب الطبعات.",
   "sections": [
    [
     "الفكرة",
     "Node بيشغل الكود في خيط واحد، لكنه مش بيستنى العملية البطيئة. العملية بتتحول للنظام، ولما تخلص بترجع للطابور. الخيط بيفضل يخدم طلبات تانية في الوقت ده."
    ],
    [
     "الترتيب",
     "الكود المتزامن الأول، بعدين الميكروتاسك (Promise وqueueMicrotask)، وبعدين الماكروتاسك (setTimeout). الترتيب ده بيتكرر في كل دورة، وغلطه سبب معظم الأخطاء الغريبة."
    ],
    [
     "التبعات",
     "أي شغل تقيل متزامن بيوقف كل الطلبات، لأن الخيط واحد. الحل: تقسيم العمل، أو تشغيله في عملية منفصلة. ده أهم درس أداء في الباك إند."
    ],
    [
     "شغّله على جهازك",
     "انسخ المثال في ملف loop.js وشغله بـ`node loop.js`. نفس الترتيب هيظهر، لأن المعاينة هنا بتستخدم نفس المحرك."
    ]
   ],
   "code": "console.log(\"1 متزامن\");\n\nsetTimeout(() => console.log(\"4 timeout\"), 0);\n\nPromise.resolve().then(() => console.log(\"3 microtask\"));\n\nqueueMicrotask(() => console.log(\"2 queueMicrotask\"));\n\nsetTimeout(() => {\n  console.log(\"5 timeout تاني\");\n  Promise.resolve().then(() => console.log(\"6 microtask جوه timeout\"));\n}, 0);\n\nconsole.log(\"7 متزامن أخير\");",
   "tasks": [
    {
     "prompt": "توقع ترتيب الطبعات قبل التشغيل، بعدين شغل وقارن.",
     "hint": "متزامن ثم ميكروتاسك ثم ماكروتاسك.",
     "solution": "// 1 7 2 3 4 5 6",
     "criteria": "الترتيب مطابق للتوقع."
    },
    {
     "prompt": "أضف مهمة تقيلة وهمية وشوف أثرها.",
     "hint": "حلقة فاضية لنص ثانية.",
     "solution": "const end = Date.now() + 500; while (Date.now() < end) {} console.log(\"حجزت الخيط\");",
     "criteria": "الطبعات المتزامنة اتأخرت بعدها."
    }
   ],
   "checks": [
    "أعرف ترتيب الميكروتاسك والماكروتاسك.",
    "أعرف إن الشغل التقيل بيوقف كل حاجة."
   ],
   "questions": [
    [
     "Promise بينفذ إمتى؟",
     [
      "بعد setTimeout",
      "قبل setTimeout",
      "فورًا"
     ],
     1,
     "الميكروتاسك بتيجي الأول."
    ],
    [
     "الشغل المتزامن التقيل؟",
     [
      "ممنوع",
      "بيوقف الطلبات",
      "بيشتغل في الخلفية"
     ],
     1,
     "خيط واحد بس."
    ]
   ],
   "progressKey": "backend-v1/event-loop"
  },
  {
   "title": "الوحدات: CommonJS وESM",
   "goal": "تقسم الكود لملفات وتستوردها صح.",
   "outcome": "وحدة بتصدّر دالة ووحدة بتستخدمها.",
   "sections": [
    [
     "الفكرة",
     "كل ملف وحدة ليه نطاقه الخاص. CommonJS بيستخدم `require` و`module.exports`، وESM بيستخدم `import` و`export`. الاتنين شغالين في Node، والاختيار بيتحدد من إعدادات المشروع."
    ],
    [
     "الفرق",
     "CommonJS بيحمّل وقت التنفيذ، فتقدر تحط require جوه شرط. ESM بيترفع للأعلى، والاستيراد ثابت. في مشاريع جديدة، ESM هو الأنضف."
    ],
    [
     "التصدير",
     "صدّر الحد الأدنى: دالة أو كائنين. تصدير كل حاجة بيكسر حدود الوحدة ويصعّب التتبع. الوحدة الواضحة أسهل في الاختبار."
    ],
    [
     "شغّله على جهازك",
     "في مشروع CommonJS: ملف math.js فيه module.exports، وapp.js فيه require، وشغّل `node app.js`. لـESM ضيف سطر النوع في package.json واستخدم import."
    ]
   ],
   "code": "// math.js (محاكاة شكل الوحدة)\nconst mathModule = {\n  add: (a, b) => a + b,\n  clamp: (n, min, max) => Math.min(max, Math.max(min, n)),\n  version: \"1.0.0\"\n};\n\n// app.js\nconst { add, clamp } = mathModule;\nconsole.log(\"add:\", add(2, 3));\nconsole.log(\"clamp:\", clamp(15, 0, 10));\nconsole.log(\"الإصدار:\", mathModule.version);\n\n// نفس الفكرة في ESM: export function add(a,b){...} ثم import { add } from \"./math.js\"\nconsole.log(\"ESM: تصدير بالاسم واستيراد بالاسم\");",
   "tasks": [
    {
     "prompt": "أضف دالة sum لكل الأرقام وصدّرها.",
     "hint": "reduce.",
     "solution": "sum: arr => arr.reduce((n, x) => n + x, 0)",
     "criteria": "الدالة موجودة وبتشتغل."
    },
    {
     "prompt": "خلي الوحدة تصدّر دالة واحدة بس.",
     "hint": "module.exports = fn.",
     "solution": "module.exports = add;",
     "criteria": "الاستخدام بقى require ثم استدعاء مباشر."
    }
   ],
   "checks": [
    "أعرف الفرق بين require وimport.",
    "أصدّر الحد الأدنى."
   ],
   "questions": [
    [
     "require بيتحمل إمتى؟",
     [
      "بعد الرد",
      "قبل التشغيل",
      "وقت التنفيذ"
     ],
     2,
     "بيتحمل في مكانه."
    ],
    [
     "تصدير كل حاجة؟",
     [
      "مطلوب",
      "بيكسر حدود الوحدة",
      "مفيد دايمًا"
     ],
     1,
     "الحد الأدنى أوضح."
    ]
   ],
   "progressKey": "backend-v1/modules"
  },
  {
   "title": "قراءة الملفات وكتابتها",
   "goal": "تستخدم fs بشكل صحيح.",
   "outcome": "قراءة وكتابة ملف مع معالجة الأخطاء.",
   "sections": [
    [
     "الفكرة",
     "fs/promises فيه readFile وwriteFile بنسخة غير متزامنة. النسخة المتزامنة بتوقف الخيط، فاستخدامها في سيرفر بيأذي كل الطلبات."
    ],
    [
     "الأخطاء",
     "قراءة ملف مش موجود بترمي استثناء بكود ENOENT. لازم تتعامل مع الأخطاء دي صريحة، وإلا السيرفر هيسقط أو هيبعت 500 بدون سبب واضح."
    ],
    [
     "المسارات",
     "استخدم path.join لبناء المسارات، ومرجع ثابت للمجلد الحالي. المسارات النسبية بتتغير مع مكان التشغيل، وده مصدر أخطاء شائع."
    ],
    [
     "شغّله على جهازك",
     "المثال هنا بيحاكي نظام ملفات في الذاكرة، لأن المعاينة ممنوعة من الوصول للملفات. على جهازك استبدل الكائن fsLike بـfs/promises ونفس التدفق هيفضل."
    ]
   ],
   "code": "// محاكاة نظام ملفات في الذاكرة\nconst vfs = new Map();\nconst fsLike = {\n  async readFile(p) {\n    if (!vfs.has(p)) { const e = new Error(\"no such file: \" + p); e.code = \"ENOENT\"; throw e; }\n    return vfs.get(p);\n  },\n  async writeFile(p, data) { vfs.set(p, data); }\n};\n\n(async () => {\n  await fsLike.writeFile(\"/data/notes.txt\", \"سطر أول\\nسطر تاني\");\n  const txt = await fsLike.readFile(\"/data/notes.txt\");\n  console.log(\"الأسطر:\", txt.split(\"\\n\").length);\n\n  try {\n    await fsLike.readFile(\"/data/missing.txt\");\n  } catch (e) {\n    console.log(\"خطأ متوقع:\", e.code);\n  }\n  console.log(\"البرنامج كمل شغل\");\n})();",
   "tasks": [
    {
     "prompt": "أضف دالة appendFile للمحاكاة.",
     "hint": "اقرا ثم ضيف ثم اكتب.",
     "solution": "async appendFile(p, d) { vfs.set(p, (vfs.get(p) || \"\") + d); }",
     "criteria": "المحتوى بيتراكم."
    },
    {
     "prompt": "اختبر قراءة ملف مش موجود بدون ما البرنامج يقع.",
     "hint": "try/catch.",
     "solution": "try { await fsLike.readFile(\"/nope\"); } catch (e) { console.log(e.code); }",
     "criteria": "الكود بيكمل بعد الخطأ."
    }
   ],
   "checks": [
    "أستخدم النسخة غير المتزامنة.",
    "أتعامل مع ENOENT صريح."
   ],
   "questions": [
    [
     "readFileSync في سيرفر؟",
     [
      "مقبول",
      "أسرع",
      "بيوقف كل الطلبات"
     ],
     2,
     "الخيط واحد."
    ],
    [
     "كود الملف المش موجود؟",
     [
      "ECONN",
      "ENOENT",
      "EACCES"
     ],
     1,
     "ENOENT يعني غير موجود."
    ]
   ],
   "progressKey": "backend-v1/fs"
  },
  {
   "title": "المسارات وعناوين URL",
   "goal": "تفكك الرابط وتبني مسارات آمنة.",
   "outcome": "قراءة الاستعلامات وبناء مسار ملف.",
   "sections": [
    [
     "الفكرة",
     "new URL بيفكك الرابط لأجزاء: البروتوكول والمسار والاستعلامات. URLSearchParams بيقرا القيم بأمان مع فك التشفير، وده أفضل من تقسيم النص يدوي."
    ],
    [
     "المسارات",
     "المسار بيتبني بـpath.join، والمستخدم مش لازم يقدر يطلع من المجلد المسموح. أي مسار جاي من الخارج لازم يتحقق، وإلا فيه ثغرة تجاوز مجلد."
    ],
    [
     "الاستعلامات",
     "القيم بترجع نصوص دايمًا، فالأرقام محتاجة تحويل وتحقق. القيمة الغلط بترجع NaN، ولازم تتعامل معاها قبل استخدامها في استعلام قاعدة بيانات."
    ],
    [
     "شغّله على جهازك",
     "المثال بيشتغل زي ما هو في المتصفح وNode لأن URL متاح في الاتنين. جرّب `node url.js` بنفس الكود."
    ]
   ],
   "code": "const u = new URL(\"https://api.example.com/v1/items/42?page=2&tag=a%20b&tag=c\");\n\nconsole.log(\"المسار:\", u.pathname);\nconsole.log(\"الأجزاء:\", u.pathname.split(\"/\").filter(Boolean));\nconsole.log(\"page:\", u.searchParams.get(\"page\"));\nconsole.log(\"tag:\", u.searchParams.getAll(\"tag\"));\n\nconst page = Number(u.searchParams.get(\"page\") || 1);\nconsole.log(\"page رقم:\", page, \"| صالح:\", Number.isFinite(page) && page > 0);\n\nfunction safeJoin(base, name) {\n  const clean = String(name).replace(/[\\\\/]+/g, \"\").replace(/\\.\\./g, \"\");\n  return base.replace(/\\/$/, \"\") + \"/\" + clean;\n}\nconsole.log(safeJoin(\"/uploads\", \"../../etc/passwd\"));\nconsole.log(safeJoin(\"/uploads\", \"photo.png\"));",
   "tasks": [
    {
     "prompt": "اقرا حد أقصى للصفحة مع قيمة افتراضية.",
     "hint": "Number + fallback.",
     "solution": "const limit = Math.min(50, Math.max(1, Number(u.searchParams.get(\"limit\") || 10)));",
     "criteria": "القيمة بين 1 و50."
    },
    {
     "prompt": "ارفض أي اسم ملف فيه نقطتين متتاليتين.",
     "hint": "includes.",
     "solution": "if (name.includes(\"..\")) throw new Error(\"bad name\");",
     "criteria": "المحاولة بترفض."
    }
   ],
   "checks": [
    "أستخدم URL بدل التقسيم اليدوي.",
    "أتحقق من المسارات الجاية من الخارج."
   ],
   "questions": [
    [
     "قيم الاستعلام نوعها؟",
     [
      "نصوص",
      "أرقام",
      "منطقية"
     ],
     0,
     "محتاجة تحويل."
    ],
    [
     "مسار فيه نقطتين؟",
     [
      "خطر تجاوز مجلد",
      "مفيد",
      "عادي"
     ],
     0,
     "لازم تحقق."
    ]
   ],
   "progressKey": "backend-v1/url-path"
  },
  {
   "title": "سيرفر HTTP خام",
   "goal": "تشوف السيرفر بدون أي مكتبة.",
   "outcome": "تعرف شكل الطلب والرد على المستوى الأساسي.",
   "sections": [
    [
     "الفكرة",
     "وحدة http بتعمل سيرفر بـcreateServer. كل طلب بيوصل ككائن فيه method وurl وترويسات، والرد بيتكتب بـwriteHead ثم end."
    ],
    [
     "الحالة",
     "الحالة رقم بيعبر عن النتيجة: 200 نجاح، 201 إنشاء، 400 طلب غلط، 401 بدون مصادقة، 404 غير موجود، 500 خطأ سيرفر. الرقم الصح بيوفر وقت تشخيص كبير."
    ],
    [
     "الجسم",
     "جسم الطلب بيوصل على شكل قطع (stream)، فلازم تجمعه قبل ما تقراه. ده سبب إن قراءة JSON محتاجة خطوة تجميع، مش قراءة مباشرة."
    ],
    [
     "شغّله على جهازك",
     "المثال هنا بيحاكي السيرفر في الذاكرة. على جهازك: سيرفر بـcreateServer بيرد ok، ثم listen على 3000، وبعدها افتح localhost:3000."
    ]
   ],
   "code": "function createServer(handler) {\n  return { request(method, url, body) {\n    const res = { status: 0, headers: {}, body: \"\" };\n    const response = {\n      writeHead(s, h) { res.status = s; Object.assign(res.headers, h || {}); },\n      end(t) { res.body = t || \"\"; }\n    };\n    handler({ method, url, body }, response);\n    return res;\n  } };\n}\n\nconst server = createServer((req, res) => {\n  if (req.url === \"/health\") { res.writeHead(200, { \"content-type\": \"text/plain\" }); res.end(\"ok\"); return; }\n  res.writeHead(404, { \"content-type\": \"text/plain\" }); res.end(\"not found\");\n});\n\nconsole.log(server.request(\"GET\", \"/health\"));\nconsole.log(server.request(\"GET\", \"/nope\"));\nconsole.log(\"المنفذ:\", 3000, \"| العنوان:\", \"http://localhost:3000\");",
   "tasks": [
    {
     "prompt": "أضف مسار /echo بيرجع نفس جسم الطلب.",
     "hint": "استخدم req.body.",
     "solution": "if (req.url === \"/echo\") { res.writeHead(200, {}); res.end(req.body); return; }",
     "criteria": "الجسم بيترجع زي ما هو."
    },
    {
     "prompt": "أضف ترويسة content-type للردود كلها.",
     "hint": "في writeHead.",
     "solution": "res.writeHead(status, { \"content-type\": \"application/json\" });",
     "criteria": "الترويسة ظاهرة في كل رد."
    }
   ],
   "checks": [
    "أعرف شكل الطلب والرد الأساسي.",
    "أستخدم الحالة الصح لكل نتيجة."
   ],
   "questions": [
    [
     "جسم الطلب بيوصل إزاي؟",
     [
      "مش بيوصل",
      "على قطع تحتاج تجميع",
      "كامل مرة واحدة"
     ],
     1,
     "لازم تجمعه قبل القراءة."
    ],
    [
     "201 معناها؟",
     [
      "تم الإنشاء",
      "خطأ",
      "غير موجود"
     ],
     0,
     "نجاح مع إنشاء مورد."
    ]
   ],
   "progressKey": "backend-v1/http"
  },
  {
   "title": "npm والحزم",
   "goal": "تثبت الحزم وتفهم الإصدارات.",
   "outcome": "تعرف تختار إصدار وتقرا package.json.",
   "sections": [
    [
     "الفكرة",
     "npm بيجيب الحزم من السجل ويسجلها في package.json وpackage-lock.json. القفل بيثبت الشجرة بالظبط، فلازم يتحفظ في المستودع."
    ],
    [
     "الإصدارات",
     "الصيغة major.minor.patch. الرمز ^ بيسمح بتحديثات minor وpatch، و~ بيسمح بـpatch بس. التغيير في major معناه تغيير كاسر محتمل."
    ],
    [
     "الاختيار",
     "قبل أي حزمة: هل هي مصانة، وآخر تحديث إمتى، وكم اعتمادية بتجيب معاها. الحزمة اللي بتجيب 200 اعتمادية تكلفة صيانة كبيرة."
    ],
    [
     "شغّله على جهازك",
     "`npm init -y` ثم `npm i express` ثم `npm i -D nodemon`. المثال بيحاكي مطابقة الإصدارات بقواعد semver."
    ]
   ],
   "code": "function parse(v) { return v.split(\".\").map(Number); }\nfunction satisfies(range, version) {\n  const [rMajor, rMinor] = parse(range.replace(/^[\\^~]/, \"\"));\n  const [maj, min, patch] = parse(version);\n  if (range.startsWith(\"^\")) return maj === rMajor && (min > rMinor || (min === rMinor && patch >= 0));\n  if (range.startsWith(\"~\")) return maj === rMajor && min === rMinor;\n  return version === range;\n}\n\nconst deps = { express: \"^4.19.2\", pg: \"^8.11.5\", dotenv: \"^16.4.5\" };\nconsole.log(\"المطلوب:\", deps);\nconsole.log(\"express 4.21.0 مقبول؟\", satisfies(deps.express, \"4.21.0\"));\nconsole.log(\"express 5.0.0 مقبول؟\", satisfies(deps.express, \"5.0.0\"));\nconsole.log(\"pg 8.11.9 مقبول؟\", satisfies(deps.pg, \"8.11.9\"));\nconsole.log(\"عدد الاعتماديات المباشرة:\", Object.keys(deps).length);",
   "tasks": [
    {
     "prompt": "أضف حزمة تطوير وقارن بين dependencies وdevDependencies.",
     "hint": "npm i -D.",
     "solution": "// npm i -D nodemon يضيفها في devDependencies",
     "criteria": "الحزمة مسجلة في القسم الصح."
    },
    {
     "prompt": "اختبر إصدار major مختلف.",
     "hint": "5.0.0.",
     "solution": "satisfies(\"^4.19.2\", \"5.0.0\") === false",
     "criteria": "النتيجة false."
    }
   ],
   "checks": [
    "أحفظ package-lock.",
    "أفهم ^ و~."
   ],
   "questions": [
    [
     "package-lock.json؟",
     [
      "سر",
      "يتشال",
      "يتحفظ في المستودع"
     ],
     2,
     "بيثبت الشجرة."
    ],
    [
     "^4.19.2 بيسمح بـ؟",
     [
      "4.19.2 بس",
      "5.x",
      "4.x"
     ],
     2,
     "minor وpatch."
    ]
   ],
   "progressKey": "backend-v1/npm"
  },
  {
   "title": "package.json والسكربتات",
   "goal": "تضبط تشغيل المشروع بأوامر واضحة.",
   "outcome": "سكربتات dev وstart وtest.",
   "sections": [
    [
     "الفكرة",
     "scripts هي واجهة المشروع: npm start وnpm run dev وnpm test. أي حد جديد بيشغّل المشروع بأمر واحد بدل ما يسأل."
    ],
    [
     "الحقول",
     "name وversion وexports، وengines لإصدار Node المطلوب، وprivate للمشاريع غير المنشورة. الحقول دي بتمنع لبس في التركيب."
    ],
    [
     "البيئة",
     "السكربتات بتشتغل بنفس متغيرات البيئة، وبتقدر تحط قيم قبل الأمر. فصل سكربت التطوير عن الإنتاج بيمنع تشغيل أدوات التطوير على السيرفر."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي تشغيل السكربتات. على جهازك: npm run dev هيشغل nodemon، وnpm start هيشغل node العادي."
    ]
   ],
   "code": "const pkg = {\n  name: \"backend-api\",\n  version: \"1.0.0\",\n  private: true,\n  type: \"module\",\n  engines: { node: \">=20\" },\n  scripts: { dev: \"node --watch src/server.js\", start: \"node src/server.js\", test: \"node --test\" }\n};\n\nfunction run(script) {\n  const cmd = pkg.scripts[script];\n  if (!cmd) return console.log(\"سكربت غير موجود:\", script);\n  console.log(\"npm run \" + script + \" →\", cmd);\n}\n\nObject.keys(pkg.scripts).forEach(run);\nrun(\"deploy\");\nconsole.log(\"إصدار Node المطلوب:\", pkg.engines.node);\nconsole.log(\"نوع الوحدات:\", pkg.type);",
   "tasks": [
    {
     "prompt": "أضف سكربت migrate.",
     "hint": "أمر على ملف.",
     "solution": "migrate: \"node scripts/migrate.js\"",
     "criteria": "السكربت بيتشغل بالأمر."
    },
    {
     "prompt": "امنع نشر المشروع بالخطأ.",
     "hint": "private.",
     "solution": "private: true",
     "criteria": "npm publish بيرفض."
    }
   ],
   "checks": [
    "أضبط سكربتات واضحة.",
    "أحدد إصدار Node."
   ],
   "questions": [
    [
     "npm start بيعمل إيه؟",
     [
      "بيشغل script.start",
      "بيثبت",
      "بينشر"
     ],
     0,
     "واجهة التشغيل."
    ],
    [
     "private: true؟",
     [
      "يمنع التثبيت",
      "يسرع",
      "يمنع النشر"
     ],
     2,
     "للمشاريع الداخلية."
    ]
   ],
   "progressKey": "backend-v1/package-json"
  },
  {
   "title": "الإعدادات ومتغيرات البيئة",
   "goal": "تفصل الإعدادات عن الكود.",
   "outcome": "إعداد مقروء من البيئة مع تحقق وقيم افتراضية.",
   "sections": [
    [
     "الفكرة",
     "المفاتيح وروابط قاعدة البيانات مش مكانها الكود. process.env بيقرا من البيئة، وملف .env للتطوير المحلي فقط، ومش بيتحفظ في المستودع."
    ],
    [
     "التحقق",
     "إعداد ناقص لازم يوقف التشغيل برسالة واضحة، مش يشتغل بنصف قيمة. التحقق عند البداية أفضل ألف مرة من خطأ غامض بعد أسبوع."
    ],
    [
     "الأسرار",
     "أي مفتاح في الواجهة بيبقى مكشوف. مفاتيح الخدمات تفضل على السيرفر، والسيرفر هو اللي بيكلم الخدمة. القاعدة دي مش قابلة للتفاوض."
    ],
    [
     "شغّله على جهازك",
     "npm i dotenv ثم تحميل الإعداد في أول ملف. المثال هنا بيحاكي قراءة البيئة والتحقق."
    ]
   ],
   "code": "const env = { PORT: \"3000\", DATABASE_URL: \"postgres://localhost/app\", NODE_ENV: \"development\" };\n\nfunction config(e) {\n  const errors = [];\n  const port = Number(e.PORT || 3000);\n  if (!Number.isInteger(port) || port < 1 || port > 65535) errors.push(\"PORT غير صالح\");\n  if (!e.DATABASE_URL) errors.push(\"DATABASE_URL مطلوب\");\n  if (![\"development\", \"test\", \"production\"].includes(e.NODE_ENV || \"development\")) errors.push(\"NODE_ENV غير معروف\");\n  return { errors, value: { port, db: e.DATABASE_URL, env: e.NODE_ENV || \"development\", isProd: e.NODE_ENV === \"production\" } };\n}\n\nconst a = config(env);\nconsole.log(\"صالح:\", a.errors.length === 0, a.value);\nconst b = config({ PORT: \"abc\" });\nconsole.log(\"أخطاء:\", b.errors);",
   "tasks": [
    {
     "prompt": "أضف مفتاح JWT_SECRET إجباري بطول 32 حرف على الأقل.",
     "hint": "فحص الطول.",
     "solution": "if (!e.JWT_SECRET || e.JWT_SECRET.length < 32) errors.push(\"JWT_SECRET قصير\");",
     "criteria": "الإعداد بيوقف لو المفتاح ناقص."
    },
    {
     "prompt": "خلي PORT الافتراضي 8080 في الإنتاج.",
     "hint": "شرط على NODE_ENV.",
     "solution": "const port = Number(e.PORT || (e.NODE_ENV === \"production\" ? 8080 : 3000));",
     "criteria": "القيمة بتتغير حسب البيئة."
    }
   ],
   "checks": [
    "أتحقق من الإعداد عند البداية.",
    "مفيش أسرار في المستودع."
   ],
   "questions": [
    [
     ".env في المستودع؟",
     [
      "لو صغير",
      "أيوه",
      "لأ"
     ],
     2,
     "فيه أسرار محلية."
    ],
    [
     "إعداد ناقص؟",
     [
      "يتجاهل",
      "يوقف التشغيل",
      "يكمل"
     ],
     1,
     "رسالة واضحة أرخص من خطأ غامض."
    ]
   ],
   "progressKey": "backend-v1/config"
  },
  {
   "title": "قراءة جسم الطلب (JSON)",
   "goal": "تقرا JSON بأمان.",
   "outcome": "تحويل صحيح مع رفض الجسم الغلط.",
   "sections": [
    [
     "الفكرة",
     "جسم الطلب بيوصل كـstream. بتجمعه، ولو الحجم تعدى الحد ترفض، وبعدها تحوله بـJSON.parse. الخطوات دي هي اللي Express بيعملها في express.json."
    ],
    [
     "الأخطاء",
     "JSON غلط بيرمي استثناء. لازم يرجع 400 برسالة واضحة، مش 500. المستخدم لازم يعرف إن المشكلة في الطلب نفسه."
    ],
    [
     "الحد",
     "بدون حد للحجم، أي حد يقدر يبعت ميجابايتات ويستهلك الذاكرة. الحد الافتراضي في Express حوالي 100 كيلوبايت، وده معقول لمعظم الـAPI."
    ],
    [
     "شغّله على جهازك",
     "استخدم express.json بحد 100kb وبعدها req.body جاهز. المثال بيحاكي نفس الخطوات."
    ]
   ],
   "code": "function parseJsonBody(raw, maxBytes = 100000) {\n  if (typeof raw !== \"string\") return { status: 400, error: \"جسم غير نصي\" };\n  const bytes = new TextEncoder().encode(raw).length;\n  if (bytes > maxBytes) return { status: 413, error: \"الجسم كبير\" };\n  if (!raw.trim()) return { status: 400, error: \"جسم فاضي\" };\n  try { return { status: 200, value: JSON.parse(raw) }; }\n  catch (e) { return { status: 400, error: \"JSON غير صالح: \" + e.message.slice(0, 40) }; }\n}\n\nconsole.log(parseJsonBody('{\"title\":\"مهمة\",\"done\":false}'));\nconsole.log(parseJsonBody(\"{title:}\"));\nconsole.log(parseJsonBody(\"\"));\nconsole.log(parseJsonBody(\"x\".repeat(200000)).status);",
   "tasks": [
    {
     "prompt": "ارفض أي جسم مش object.",
     "hint": "typeof + Array.isArray.",
     "solution": "if (typeof value !== \"object\" || value === null || Array.isArray(value)) return { status: 400, error: \"متوقع كائن\" };",
     "criteria": "الأرقام والمصفوفات بترفض."
    },
    {
     "prompt": "أضف حد أقصى لعدد المفاتيح.",
     "hint": "Object.keys().length.",
     "solution": "if (Object.keys(value).length > 50) return { status: 400, error: \"مفاتيح كثيرة\" };",
     "criteria": "الجسم الكبير بيفشل."
    }
   ],
   "checks": [
    "أجمع الجسم قبل القراءة.",
    "أرجع 400 للـJSON الغلط."
   ],
   "questions": [
    [
     "JSON غلط يرجّع؟",
     [
      "400",
      "500",
      "200"
     ],
     0,
     "الطلب نفسه غلط."
    ],
    [
     "حد حجم الجسم؟",
     [
      "ضروري",
      "يزود السرعة",
      "مش مهم"
     ],
     0,
     "حماية من استهلاك الذاكرة."
    ]
   ],
   "progressKey": "backend-v1/json-body"
  },
  {
   "title": "غير المتزامن: callback وPromise وasync",
   "goal": "تكتب كود غير متزامن مقروء.",
   "outcome": "تحويل callback لـPromise ثم async/await.",
   "sections": [
    [
     "الفكرة",
     "الـcallback كان الأساس، وPromise جابت تسلسل واضح، وasync/await خلت الكود يبان متزامن. الفهم التراكمي ده بيسهل قراءة أي كود قديم."
    ],
    [
     "الأخطاء",
     "مع async/await، الخطأ بيتمسك بـtry/catch. مع Promise، بـcatch. نسيان المعالجة بيسبب unhandled rejection، وممكن يسقط العملية."
    ],
    [
     "التوازي",
     "Promise.all بيشغل المهام مع بعض، وfor await بيسلسلها. الفرق في الزمن كبير لما المهام مستقلة، والاختيار الصح بيوفر ثواني في كل طلب."
    ],
    [
     "شغّله على جهازك",
     "نفس الكود بيشتغل في Node والمتصفح. جرّب `node async.js` وشوف الترتيب والزمن."
    ]
   ],
   "code": "const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));\n\nfunction oldStyle(cb) { setTimeout(() => cb(null, \"نتيجة\"), 50); }\nconst promisified = () => new Promise((res, rej) => oldStyle((err, v) => err ? rej(err) : res(v)));\n\n(async () => {\n  console.log(\"callback:\", await promisified());\n\n  const t0 = Date.now();\n  const [a, b, c] = await Promise.all([wait(60, \"أ\"), wait(60, \"ب\"), wait(60, \"ج\")]);\n  console.log(\"بالتوازي:\", a, b, c, \"في\", Date.now() - t0, \"ms\");\n\n  const t1 = Date.now();\n  const seq = [];\n  for (const ms of [60, 60, 60]) seq.push(await wait(ms, \"x\"));\n  console.log(\"بالتسلسل:\", seq.length, \"في\", Date.now() - t1, \"ms\");\n\n  try { await Promise.reject(new Error(\"فشل متوقع\")); }\n  catch (e) { console.log(\"اتمسك:\", e.message); }\n})();",
   "tasks": [
    {
     "prompt": "شغل 5 مهام مستقلة بالتوازي واقيس الزمن.",
     "hint": "Promise.all.",
     "solution": "await Promise.all([1,2,3,4,5].map(i => wait(50, i)));",
     "criteria": "الزمن قريب من 50ms مش 250ms."
    },
    {
     "prompt": "أضف مهلة قصوى لمهمة.",
     "hint": "Promise.race مع مؤقت.",
     "solution": "await Promise.race([wait(500, \"بطيء\"), wait(50, \"مهلة\")]);",
     "criteria": "النتيجة بترجع بسرعة."
    }
   ],
   "checks": [
    "أستخدم try/catch مع await.",
    "أفرق بين التوازي والتسلسل."
   ],
   "questions": [
    [
     "Promise.all بترجع إمتى؟",
     [
      "فورًا",
      "لما أول واحد يخلص",
      "لما كلهم يخلصوا"
     ],
     2,
     "أو أول رفض."
    ],
    [
     "unhandled rejection؟",
     [
      "خطر إسقاط العملية",
      "مفيش أثر",
      "أسرع"
     ],
     0,
     "لازم معالجة."
    ]
   ],
   "progressKey": "backend-v1/async"
  },
  {
   "title": "الأخطاء وحالات الرد",
   "goal": "تعالج الأخطاء بنظام.",
   "outcome": "خطأ واضح بحالة مناسبة ورسالة مفيدة.",
   "sections": [
    [
     "الفكرة",
     "فرّق بين خطأ متوقع (طلب غلط، غير موجود) وخطأ غير متوقع (سيرفر). الأول بيرجع 4xx برسالة للمستخدم، والتاني بيرجع 500 برسالة عامة ولوج تفصيلي."
    ],
    [
     "الشكل",
     "خطأ واحد بشكل موحد فيه status وcode وmessage بيسهل التعامل. الواجهة بتقرا الكود، والمستخدم بيقرا الرسالة، والفريق بيقرا اللوج."
    ],
    [
     "عدم التسريب",
     "رسالة الخطأ الداخلي متتبعتش للمستخدم، لأنها ممكن تكشف مسارات أو استعلامات. سجلها، وابعت رسالة عامة."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي معالج أخطاء مركزي. في Express ده middleware بـ4 معاملات في آخر السلسلة."
    ]
   ],
   "code": "class AppError extends Error {\n  constructor(status, code, message) { super(message); this.status = status; this.code = code; }\n}\n\nfunction toResponse(err, isProd) {\n  if (err instanceof AppError) return { status: err.status, body: { code: err.code, message: err.message } };\n  return { status: 500, body: { code: \"internal\", message: isProd ? \"خطأ غير متوقع\" : String(err.message) } };\n}\n\nconsole.log(toResponse(new AppError(404, \"not_found\", \"المهمة غير موجودة\"), true));\nconsole.log(toResponse(new AppError(400, \"invalid\", \"العنوان مطلوب\"), true));\nconsole.log(toResponse(new TypeError(\"x is not a function\"), true));\nconsole.log(toResponse(new TypeError(\"x is not a function\"), false));",
   "tasks": [
    {
     "prompt": "أضف خطأ 409 للتعارض.",
     "hint": "AppError.",
     "solution": "throw new AppError(409, \"conflict\", \"العنصر موجود بالفعل\");",
     "criteria": "الحالة 409 بترجع."
    },
    {
     "prompt": "اخفي تفاصيل الخطأ غير المتوقع في الإنتاج.",
     "hint": "isProd.",
     "solution": "message: isProd ? \"خطأ غير متوقع\" : err.message",
     "criteria": "الرسالة عامة في الإنتاج."
    }
   ],
   "checks": [
    "أفرق بين 4xx و5xx.",
    "أخفي تفاصيل الأخطاء الداخلية."
   ],
   "questions": [
    [
     "خطأ غير متوقع يرجّع؟",
     [
      "200",
      "400",
      "500"
     ],
     2,
     "مسؤولية السيرفر."
    ],
    [
     "رسالة الخطأ الداخلي للمستخدم؟",
     [
      "أيوه",
      "لأ",
      "لو صغيرة"
     ],
     1,
     "ممكن تكشف تفاصيل."
    ]
   ],
   "progressKey": "backend-v1/errors"
  },
  {
   "title": "Express: أول سيرفر",
   "goal": "تشغل سيرفر Express وترد على مسار.",
   "outcome": "سيرفر بيرد على / و/health.",
   "sections": [
    [
     "الفكرة",
     "Express مكتبة بتغلف http: بتديك app ومسارات ومعالجات بـreq وres. الكود بيبقى أقصر وأوضح من السيرفر الخام."
    ],
    [
     "الرد",
     "`res.send` بيرد بنص أو HTML، و`res.json` بيرد JSON بترويسة صح، و`res.status` بيحدد الحالة. استخدم الدالة المناسبة لنوع المحتوى."
    ],
    [
     "التشغيل",
     "السيرفر بيسمع على منفذ بـ`app.listen`. المنفذ من البيئة عشان الاستضافة تحددها، والقيمة الافتراضية للتطوير المحلي."
    ],
    [
     "شغّله على جهازك",
     "`npm i express` ثم ملف server.js فيه app.listen(3000) و`node server.js`. المثال هنا بيحاكي app وreq/res في الذاكرة."
    ]
   ],
   "code": "// محاكاة صغيرة لشكل Express\nfunction express() {\n  const routes = [];\n  const app = { get(p, h) { routes.push({ m: \"GET\", p, h }); },\n    handle(method, url) {\n      const r = routes.find(x => x.m === method && x.p === url);\n      const req = { method, url };\n      const res = { status: 200, body: \"\", headers: {}, status_(s) { this.status = s; return this; },\n        send(t) { this.body = String(t); return this; },\n        json(o) { this.headers[\"content-type\"] = \"application/json\"; this.body = JSON.stringify(o); return this; } };\n      if (!r) return { status: 404, body: \"not found\" };\n      r.h(req, res);\n      return { status: res.status, headers: res.headers, body: res.body };\n    } };\n  return app;\n}\n\nconst app = express();\napp.get(\"/\", (req, res) => res.send(\"أهلاً\"));\napp.get(\"/health\", (req, res) => res.status_(200).json({ ok: true }));\n\nconsole.log(app.handle(\"GET\", \"/\"));\nconsole.log(app.handle(\"GET\", \"/health\"));\nconsole.log(app.handle(\"GET\", \"/missing\"));",
   "tasks": [
    {
     "prompt": "أضف مسار /version بيرجع رقم الإصدار JSON.",
     "hint": "app.get + res.json.",
     "solution": "app.get(\"/version\", (req, res) => res.json({ version: \"1.0.0\" }));",
     "criteria": "المسار بيرجع JSON."
    },
    {
     "prompt": "غير حالة /health لـ200 صريحة.",
     "hint": "res.status.",
     "solution": "res.status_(200).json({ ok: true })",
     "criteria": "الحالة 200 في الرد."
    }
   ],
   "checks": [
    "أعرف شكل app والمسارات.",
    "أستخدم res.json للمحتوى المنظم."
   ],
   "questions": [
    [
     "res.json بيعمل إيه؟",
     [
      "يقرا ملف",
      "يرد JSON بترويسة",
      "ينشر"
     ],
     1,
     "نوع المحتوى بيتحدد تلقائي."
    ],
    [
     "المنفذ من فين؟",
     [
      "من البيئة",
      "من المتصفح",
      "ثابت دايمًا"
     ],
     0,
     "الاستضافة بتحدده."
    ]
   ],
   "progressKey": "backend-v1/express-intro"
  },
  {
   "title": "المسارات (routing)",
   "goal": "تنظم المسارات حسب المورد.",
   "outcome": "مسارات مرتبة لكل عملية.",
   "sections": [
    [
     "الفكرة",
     "المسار بيتحدد بالطريقة (GET/POST) والمسار. تنظيم المسارات حسب المورد بيمنع التكرار ويخلي التوسع سهل."
    ],
    [
     "الترتيب",
     "المسارات بتتفحص بالترتيب، فالمسار العام قبل الخاص بياخد الطلب. رتب من الأخص للأعم، وحط 404 في الآخر."
    ],
    [
     "التنظيم",
     "استخدم router منفصل لكل مورد: ملف للمهام وملف للمستخدمين. الملف الكبير بيمنع المراجعة، والتقسيم بيخلي كل ملف مسؤول عن مورد واحد."
    ],
    [
     "شغّله على جهازك",
     "`const r = express.Router()` ثم `r.get(...)` و`app.use(\"/api/tasks\", r)`. المثال بيحاكي router."
    ]
   ],
   "code": "function router() {\n  const stack = [];\n  const r = { get(p, h) { stack.push({ m: \"GET\", p, h }); }, post(p, h) { stack.push({ m: \"POST\", p, h }); },\n    match(method, url) {\n      const hit = stack.find(x => x.m === method && x.p === url);\n      return hit ? hit.h({ method, url }) : null;\n    } };\n  return r;\n}\n\nconst tasks = router();\ntasks.get(\"/\", () => ({ status: 200, body: \"كل المهام\" }));\ntasks.get(\"/today\", () => ({ status: 200, body: \"مهام اليوم\" }));\ntasks.post(\"/\", () => ({ status: 201, body: \"اتضافت\" }));\n\nconsole.log(tasks.match(\"GET\", \"/today\"));\nconsole.log(tasks.match(\"GET\", \"/\"));\nconsole.log(tasks.match(\"POST\", \"/\"));\nconsole.log(\"غير موجود؟\", tasks.match(\"DELETE\", \"/\") === null);",
   "tasks": [
    {
     "prompt": "أضف مسار تقارير /reports/summary.",
     "hint": "أخص من /.",
     "solution": "tasks.get(\"/reports/summary\", () => ({ status: 200, body: \"ملخص\" }));",
     "criteria": "المسار بيرد صح."
    },
    {
     "prompt": "أضف مسار 404 احتياطي.",
     "hint": "مسار عام في الآخر.",
     "solution": "tasks.get(\"*\", () => ({ status: 404, body: \"not found\" }));",
     "criteria": "أي مسار مجهول بيرجع 404."
    }
   ],
   "checks": [
    "أنظم المسارات حسب المورد.",
    "أرتب من الأخص للأعم."
   ],
   "questions": [
    [
     "المسار العام قبل الخاص؟",
     [
      "بياخد الطلب",
      "أسرع",
      "مفيش فرق"
     ],
     0,
     "الترتيب بيأثر."
    ],
    [
     "router منفصل لكل مورد؟",
     [
      "أبطأ",
      "ممنوع",
      "أوضح"
     ],
     2,
     "كل ملف مسؤولية واحدة."
    ]
   ],
   "progressKey": "backend-v1/express-routing"
  },
  {
   "title": "معاملات المسار (params)",
   "goal": "تقرا معرّف المورد من الرابط.",
   "outcome": "مسار /tasks/:id بيرجع المهمة المطلوبة.",
   "sections": [
    [
     "الفكرة",
     "`:id` جزء متغير في المسار، وبيوصل في `req.params.id` كنص. ده الشكل المعتاد لمعرّف مورد في REST."
    ],
    [
     "التحقق",
     "المعرّف بيجي من المستخدم، فلازم يتحقق: رقم صحيح وموجب، أو UUID. معرّف غلط يرجّع 400، ومش موجود يرجّع 404. الفرق مهم للعميل."
    ],
    [
     "الاستخدام",
     "المعرّف بيتحول لرقم قبل الاستعلام. تمريره كنص لاستعلام SQL ممكن يسبب مقارنات غريبة، والتحويل الصريح بيمنعها."
    ],
    [
     "شغّله على جهازك",
     "`app.get(\"/tasks/:id\", (req,res)=>...)` مع Express. المثال بيحاكي مطابقة المعامل."
    ]
   ],
   "code": "const items = [{ id: 1, title: \"أ\" }, { id: 2, title: \"ب\" }];\n\nfunction match(pattern, url) {\n  const pp = pattern.split(\"/\").filter(Boolean), up = url.split(\"/\").filter(Boolean);\n  if (pp.length !== up.length) return null;\n  const params = {};\n  for (let i = 0; i < pp.length; i++) {\n    if (pp[i].startsWith(\":\")) params[pp[i].slice(1)] = decodeURIComponent(up[i]);\n    else if (pp[i] !== up[i]) return null;\n  }\n  return params;\n}\n\nfunction handler(url) {\n  const p = match(\"/tasks/:id\", url);\n  if (!p) return { status: 404, body: \"مسار غير معروف\" };\n  const id = Number(p.id);\n  if (!Number.isInteger(id) || id < 1) return { status: 400, body: \"معرّف غير صالح\" };\n  const found = items.find(i => i.id === id);\n  return found ? { status: 200, body: found } : { status: 404, body: \"المهمة غير موجودة\" };\n}\n\nconsole.log(handler(\"/tasks/2\"));\nconsole.log(handler(\"/tasks/abc\"));\nconsole.log(handler(\"/tasks/99\"));",
   "tasks": [
    {
     "prompt": "أضف مسار فرعي /tasks/:id/comments.",
     "hint": "نمط أطول.",
     "solution": "match(\"/tasks/:id/comments\", \"/tasks/2/comments\")",
     "criteria": "المعاملات بتترجع صح."
    },
    {
     "prompt": "ارفض المعرّفات الأكبر من 10000.",
     "hint": "شرط.",
     "solution": "if (id > 10000) return { status: 400, body: \"معرّف غير صالح\" };",
     "criteria": "القيمة الكبيرة بترفض."
    }
   ],
   "checks": [
    "أحول المعرّف وأتحقق منه.",
    "أفرق بين 400 و404."
   ],
   "questions": [
    [
     "req.params.id نوعه؟",
     [
      "نص",
      "رقم",
      "كائن"
     ],
     0,
     "لازم تحويل."
    ],
    [
     "معرّف مش موجود؟",
     [
      "400",
      "404",
      "500"
     ],
     1,
     "المورد مش موجود."
    ]
   ],
   "progressKey": "backend-v1/route-params"
  },
  {
   "title": "الاستعلامات (query)",
   "goal": "تضيف فلترة وترتيب وتقسيم صفحات.",
   "outcome": "قراءة page وlimit وsort بأمان.",
   "sections": [
    [
     "الفكرة",
     "`req.query` بياخد قيم بعد علامة الاستعلام. الفلترة والترتيب والتقسيم بيتموا هنا، مش في المسار نفسه."
    ],
    [
     "التحقق",
     "كل قيمة محتاجة تحويل وحدود: page رقم موجب، limit بين 1 و100، sort من قائمة مسموحة. الترتيب الحر من المستخدم خطر في SQL."
    ],
    [
     "الافتراضات",
     "قيم افتراضية معقولة بتقلل الأخطاء: page=1 وlimit=20 وsort=newest. الواجهة بتفترضها بدل ما تبعت كل حاجة."
    ],
    [
     "شغّله على جهازك",
     "`const { page = 1, limit = 20 } = req.query;` مع Express. المثال بيحاكي التحويل والحدود."
    ]
   ],
   "code": "function parseQuery(search) {\n  const u = new URLSearchParams(search);\n  const page = Math.max(1, Number(u.get(\"page\") || 1));\n  const limit = Math.min(100, Math.max(1, Number(u.get(\"limit\") || 20)));\n  const allowed = [\"newest\", \"oldest\", \"title\"];\n  const sort = allowed.includes(u.get(\"sort\")) ? u.get(\"sort\") : \"newest\";\n  const errors = [];\n  if (!Number.isFinite(page)) errors.push(\"page غير صالح\");\n  if (!Number.isFinite(limit)) errors.push(\"limit غير صالح\");\n  return { page, limit, sort, offset: (page - 1) * limit, errors };\n}\n\nconsole.log(parseQuery(\"?page=3&limit=500&sort=title\"));\nconsole.log(parseQuery(\"?page=abc\"));\nconsole.log(parseQuery(\"?sort=price; DROP TABLE tasks\"));\nconsole.log(parseQuery(\"\"));",
   "tasks": [
    {
     "prompt": "أضف فلتر q للبحث مع حد أقصى 60 حرف.",
     "hint": "slice.",
     "solution": "const q = String(u.get(\"q\") || \"\").slice(0, 60);",
     "criteria": "النص الطويل بيتقص."
    },
    {
     "prompt": "أضف فلتر حالة done مسموح بـtrue/false فقط.",
     "hint": "تحقق من القيمتين.",
     "solution": "const done = [\"true\",\"false\"].includes(u.get(\"done\")) ? u.get(\"done\") === \"true\" : null;",
     "criteria": "أي قيمة تانية بتتجاهل."
    }
   ],
   "checks": [
    "أحدد حدود لكل قيمة.",
    "أستخدم قائمة مسموحة للترتيب."
   ],
   "questions": [
    [
     "sort حر من المستخدم؟",
     [
      "مفيد",
      "مطلوب",
      "خطر SQL"
     ],
     2,
     "لازم قائمة مسموحة."
    ],
    [
     "limit=500؟",
     [
      "يرفض",
      "يتقص لـ100",
      "يتقبل"
     ],
     1,
     "حماية من الاستعلامات التقيلة."
    ]
   ],
   "progressKey": "backend-v1/query"
  },
  {
   "title": "الـmiddleware",
   "goal": "تفهم سلسلة المعالجة.",
   "outcome": "middleware بيسجل ويعدي الطلب.",
   "sections": [
    [
     "الفكرة",
     "الـmiddleware دالة بـreq وres وnext. بتنفذ شغل وبعدها تنادي next للانتقال للتالي. السلسلة دي هي اللي بتخلي المصادقة والتحقق واللوج ممكنة."
    ],
    [
     "الترتيب",
     "الترتيب مهم: اللوج الأول، بعدها المصادقة، بعدها التحقق، بعدها المعالج. اللي بيتحط بعد المعالج مش بيشتغل لو المعالج رد."
    ],
    [
     "الإنهاء",
     "لو الـmiddleware ردّت بدون next، السلسلة بتتوقف. ده مطلوب في المصادقة الفاشلة، ومش مطلوب في اللوج."
    ],
    [
     "شغّله على جهازك",
     "`app.use((req,res,next)=>{...next()})` مع Express. المثال بيحاكي السلسلة."
    ]
   ],
   "code": "function run(stack, req) {\n  const res = { status: 0, body: \"\" };\n  let i = 0;\n  const next = () => { const mw = stack[i++]; if (!mw) return; mw(req, res, next); };\n  next();\n  return { status: res.status, body: res.body };\n}\n\nconst log = (req, res, next) => { console.log(\"لوج:\", req.url); next(); };\nconst auth = (req, res, next) => { if (!req.token) { res.status = 401; res.body = \"محتاج تسجيل\"; return; } next(); };\nconst handler = (req, res) => { res.status = 200; res.body = \"البيانات\"; };\n\nconsole.log(run([log, auth, handler], { url: \"/tasks\", token: \"abc\" }));\nconsole.log(run([log, auth, handler], { url: \"/tasks\" }));\nconsole.log(\"المعالج اتنفذ لوحده:\", run([handler], { url: \"/x\" }));",
   "tasks": [
    {
     "prompt": "أضف middleware تضيف ترويسة وقت للرد.",
     "hint": "res.start = Date.now().",
     "solution": "const timer = (req,res,next)=>{ res.start = Date.now(); next(); };",
     "criteria": "القيمة موجودة في الرد."
    },
    {
     "prompt": "أضف middleware ترفض الطلبات بدون content-type للـPOST.",
     "hint": "شرط على method.",
     "solution": "if (req.method === \"POST\" && !req.headers?.[\"content-type\"]) { res.status = 415; return; }",
     "criteria": "الطلب بدون نوع محتوى بيرفض."
    }
   ],
   "checks": [
    "أستخدم next صح.",
    "أرتب السلاسل منطقيًا."
   ],
   "questions": [
    [
     "middleware بدون next؟",
     [
      "بتكمل",
      "خطأ",
      "بتوقف السلسلة"
     ],
     2,
     "مطلوب في الرفض."
    ],
    [
     "اللوج مكانه؟",
     [
      "جوهر المعالج",
      "آخرها",
      "أول السلسلة"
     ],
     2,
     "عشان يسجل كل طلب."
    ]
   ],
   "progressKey": "backend-v1/middleware"
  },
  {
   "title": "middleware للمصادقة",
   "goal": "تحمي المسارات بمصادقة.",
   "outcome": "مسار محمي بيرفض بدون توكن.",
   "sections": [
    [
     "الفكرة",
     "middleware المصادقة بتقرا التوكن من الترويسة، بتتحقق منه، وبتحدد المستخدم في req.user. المسارات المحمية بتستخدمها كحاجز."
    ],
    [
     "الترويسة",
     "الشكل المعتاد: `Authorization: Bearer <token>`. غيابها أو خطؤها بيرجع 401، ومش 403. 403 للحالات اللي المستخدم معروف بس مش مسموح له."
    ],
    [
     "الحد",
     "المصادقة بتثبت الهوية فقط. الصلاحيات (هل يقدر يعدل المورد ده) طبقة تانية بعدها. خلط الاتنين بيسرب بيانات مستخدمين تانيين."
    ],
    [
     "شغّله على جهازك",
     "`app.use(\"/api\", requireAuth)` مع Express. المثال بيحاكي قراءة الترويسة والتحقق."
    ]
   ],
   "code": "const users = { \"tok-1\": { id: 1, name: \"سارة\", role: \"admin\" }, \"tok-2\": { id: 2, name: \"عمر\", role: \"user\" } };\n\nfunction requireAuth(req) {\n  const h = req.headers && req.headers.authorization;\n  if (!h || !h.startsWith(\"Bearer \")) return { status: 401, body: \"توكن مطلوب\" };\n  const user = users[h.slice(7)];\n  if (!user) return { status: 401, body: \"توكن غير صالح\" };\n  req.user = user;\n  return null;\n}\n\nfunction route(req) {\n  const bad = requireAuth(req);\n  if (bad) return bad;\n  return { status: 200, body: { you: req.user.name, role: req.user.role } };\n}\n\nconsole.log(route({ headers: { authorization: \"Bearer tok-1\" } }));\nconsole.log(route({ headers: { authorization: \"Bearer nope\" } }));\nconsole.log(route({ headers: {} }));",
   "tasks": [
    {
     "prompt": "أضف رفض 403 لمستخدم مش admin على مسار إداري.",
     "hint": "فحص role بعد المصادقة.",
     "solution": "if (req.user.role !== \"admin\") return { status: 403, body: \"غير مسموح\" };",
     "criteria": "المستخدم العادي بياخد 403."
    },
    {
     "prompt": "اسمح بالتوكن من ترويسة x-api-key كبديل.",
     "hint": "فحص إضافي.",
     "solution": "const key = h || req.headers[\"x-api-key\"];",
     "criteria": "المفتاح البديل بيشتغل."
    }
   ],
   "checks": [
    "أستخدم Bearer صح.",
    "أفرق 401 من 403."
   ],
   "questions": [
    [
     "توكن ناقص يرجّع؟",
     [
      "500",
      "403",
      "401"
     ],
     2,
     "الهوية مش مثبتة."
    ],
    [
     "المصادقة بتحدد الصلاحيات؟",
     [
      "لأ، طبقة تانية",
      "أيوه",
      "مش مهم"
     ],
     0,
     "الصلاحية بعد الهوية."
    ]
   ],
   "progressKey": "backend-v1/middleware-auth"
  },
  {
   "title": "middleware للأخطاء",
   "goal": "تعالج الأخطاء في مكان واحد.",
   "outcome": "كل الأخطاء بترجع بشكل موحد.",
   "sections": [
    [
     "الفكرة",
     "Express بيعرف middleware الأخطاء من عدد المعاملات: أربعة. أي `next(err)` بيوصل لهناك، فالمعالج مش محتاج يكرر شكل الرد."
    ],
    [
     "الشكل",
     "الرد الموحد: `{ error: { code, message } }`. الواجهة بتتعامل مع شكل واحد، والفريق بيضيف أكواد جديدة بدون كسر العميل."
    ],
    [
     "اللوج",
     "سجل الخطأ مع الطلب والمستخدم والوقت. بدون ده، التشخيص بيبقى تخمين. اللوج في الإنتاج للخادم، والمستخدم بياخد رسالة قصيرة."
    ],
    [
     "شغّله على جهازك",
     "`app.use((err,req,res,next)=>{...})` في آخر الملف. المثال بيحاكي المرور للمعالج المركزي."
    ]
   ],
   "code": "class AppError extends Error { constructor(s, c, m) { super(m); this.status = s; this.code = c; } }\n\nconst logs = [];\nfunction errorHandler(err, req, res) {\n  const status = err.status || 500;\n  logs.push({ url: req.url, status, code: err.code || \"internal\", at: \"t\" });\n  res.status = status;\n  res.body = { error: { code: err.code || \"internal\", message: status === 500 ? \"خطأ غير متوقع\" : err.message } };\n  return res;\n}\n\nfunction handle(req, fn) {\n  const res = { status: 0, body: null };\n  try { fn(req, res); } catch (e) { errorHandler(e, req, res); }\n  return res;\n}\n\nconsole.log(handle({ url: \"/tasks/1\" }, () => { throw new AppError(404, \"not_found\", \"غير موجودة\"); }));\nconsole.log(handle({ url: \"/tasks\" }, () => { throw new Error(\"قاعدة البيانات وقعت\"); }));\nconsole.log(\"عدد اللوجات:\", logs.length);",
   "tasks": [
    {
     "prompt": "أضف كود خطأ افتراضي للـ500.",
     "hint": "code fallback.",
     "solution": "code: err.code || \"internal\"",
     "criteria": "الكود ظاهر في الرد."
    },
    {
     "prompt": "أضف مسار requestId لكل لوج.",
     "hint": "معرّف عشوائي قصير.",
     "solution": "logs.push({ id: Math.random().toString(36).slice(2, 8) });",
     "criteria": "كل لوج له معرّف."
    }
   ],
   "checks": [
    "أستخدم next(err) للأخطاء.",
    "أوحد شكل الرد."
   ],
   "questions": [
    [
     "middleware الأخطاء كام معامل؟",
     [
      "4",
      "3",
      "2"
     ],
     0,
     "Express بيميزه بالعدد."
    ],
    [
     "اللوج بيفيد في إيه؟",
     [
      "التشخيص",
      "التصميم",
      "السرعة"
     ],
     0,
     "بدونه التشخيص تخمين."
    ]
   ],
   "progressKey": "backend-v1/error-middleware"
  },
  {
   "title": "الملفات الثابتة",
   "goal": "تخدم ملفات ثابتة بأمان.",
   "outcome": "مجلد public متاح على مسار واضح.",
   "sections": [
    [
     "الفكرة",
     "`express.static` بيخدم مجلد كملفات ثابتة: صور وCSS وملفات الواجهة. المسار بيتحدد مرة واحدة، والملفات بتتقرا من القرص عند الطلب."
    ],
    [
     "الكاش",
     "الترويسات بتخلي المتصفح يخزن الملفات. الملفات اللي اسمها فيه بصمة محتوى تتخزن طويلًا، وغيرها مدة قصيرة."
    ],
    [
     "الأمان",
     "متخدمش مجلد المشروع كله، ولا مجلد فيه أسرار أو ملفات مصدر. الملفات اللي بتتخدم لازم تكون عامة بالقصد، مش بالحادثة."
    ],
    [
     "شغّله على جهازك",
     "`app.use(\"/static\", express.static(\"public\", { maxAge: \"1d\" }))`. المثال بيحاكي الخدمة والتحقق من المسار."
    ]
   ],
   "code": "const files = new Map([[\"logo.png\", \"binary\"], [\"app.css\", \"css\"], [\"secret.env\", \"SECRET=1\"]]);\nconst publicDir = new Set([\"logo.png\", \"app.css\"]);\n\nfunction serve(url) {\n  const name = decodeURIComponent(url.replace(\"/static/\", \"\"));\n  if (name.includes(\"..\") || name.includes(\"/\")) return { status: 400, body: \"مسار غير صالح\" };\n  if (!publicDir.has(name)) return { status: 404, body: \"غير موجود\" };\n  return { status: 200, headers: { \"cache-control\": \"public, max-age=86400\" }, body: files.get(name) };\n}\n\nconsole.log(serve(\"/static/logo.png\"));\nconsole.log(serve(\"/static/secret.env\"));\nconsole.log(serve(\"/static/../secret.env\"));",
   "tasks": [
    {
     "prompt": "ارفض أي امتداد غير مسموح.",
     "hint": "قائمة امتدادات.",
     "solution": "if (!/.(png|css|js|svg)$/.test(name)) return { status: 404, body: \"غير موجود\" };",
     "criteria": "الملفات التانية بترفض."
    },
    {
     "prompt": "أضف كاش طويل للملفات اللي اسمها فيه بصمة.",
     "hint": "regex على الاسم.",
     "solution": "const maxAge = /\\.[0-9a-f]{8}\\./.test(name) ? 31536000 : 3600;",
     "criteria": "القيمة بتتغير حسب الاسم."
    }
   ],
   "checks": [
    "أخدم مجلد عام محدود.",
    "أمنع تجاوز المسار."
   ],
   "questions": [
    [
     "خدمة مجلد المشروع كله؟",
     [
      "مفيدة",
      "خطر تسريب",
      "عادية"
     ],
     1,
     "فيه أسرار وملفات مصدر."
    ],
    [
     "ملف فيه بصمة محتوى؟",
     [
      "كاش ساعة",
      "كاش طويل",
      "بدون كاش"
     ],
     1,
     "الاسم بيتغير مع المحتوى."
    ]
   ],
   "progressKey": "backend-v1/static"
  },
  {
   "title": "التحقق من المدخلات",
   "goal": "ترفض المدخلات الغلط قبل المنطق.",
   "outcome": "مخطط تحقق بيرجع أخطاء لكل حقل.",
   "sections": [
    [
     "الفكرة",
     "التحقق طبقة قبل المنطق: كل حقل بيتفحص نوعه وطوله وقيمه. الفشل بيرجع 400 بقائمة أخطاء، والمنطق بياخد بيانات نظيفة."
    ],
    [
     "المكتبات",
     "zod أو joi بيعملوا ده بمخططات واضحة. المخطط نفسه توثيق، وبيتحول لاختبار بسهولة. اكتب المخطط مرة واستخدمه في كل المسارات."
    ],
    [
     "التنظيف",
     "التحقق بيشمل التنظيف: trim للنصوص، تحويل الأرقام، وحذف الحقول غير المسموحة. بدون التنظيف، حقول زايدة بتوصل للاستعلام."
    ],
    [
     "شغّله على جهازك",
     "`npm i zod` ثم مخطط بـz.object وتحققه قبل المعالج. المثال بيحاكي مخطط تحقق."
    ]
   ],
   "code": "const schema = {\n  title: { type: \"string\", min: 2, max: 120, required: true },\n  done: { type: \"boolean\", required: false },\n  prio: { type: \"number\", min: 1, max: 3, required: false }\n};\n\nfunction validate(body) {\n  const errors = [];\n  const out = {};\n  for (const [k, rule] of Object.entries(schema)) {\n    let v = body[k];\n    if (v === undefined || v === null) {\n      if (rule.required) errors.push({ field: k, message: \"مطلوب\" });\n      continue;\n    }\n    if (rule.type === \"string\") {\n      v = String(v).trim();\n      if (v.length < (rule.min || 0) || v.length > (rule.max || 1e9)) errors.push({ field: k, message: \"طول غير مناسب\" });\n    } else if (rule.type === \"number\") {\n      v = Number(v);\n      if (!Number.isFinite(v) || v < rule.min || v > rule.max) errors.push({ field: k, message: \"رقم غير مناسب\" });\n    } else if (rule.type === \"boolean\") {\n      v = v === true || v === \"true\";\n    }\n    out[k] = v;\n  }\n  return { errors, value: out };\n}\n\nconsole.log(validate({ title: \"  مهمة  \", prio: \"2\", extra: \"x\" }));\nconsole.log(validate({ title: \"أ\", prio: 9 }));\nconsole.log(validate({}));",
   "tasks": [
    {
     "prompt": "أضف حقل tags كمصفوفة نصوص بحد أقصى 5.",
     "hint": "Array.isArray.",
     "solution": "if (!Array.isArray(v) || v.length > 5) errors.push({ field: \"tags\", message: \"خمسة كحد أقصى\" });",
     "criteria": "المصفوفة الطويلة بترفض."
    },
    {
     "prompt": "أرجع 400 لو فيه أخطاء.",
     "hint": "شرط على الطول.",
     "solution": "if (errors.length) return { status: 400, body: { errors } };",
     "criteria": "الحالة 400 بترجع."
    }
   ],
   "checks": [
    "أتحقق قبل المنطق.",
    "أنظف المدخلات وأحذف الزايد."
   ],
   "questions": [
    [
     "حقول زايدة في الجسم؟",
     [
      "تتحذف",
      "خطأ",
      "تتحفظ"
     ],
     0,
     "التحقق بيحدد المسموح."
    ],
    [
     "التحقق في الواجهة كفاية؟",
     [
      "لأ",
      "في الإنتاج بس",
      "أيوه"
     ],
     0,
     "السيرفر لازم يتحقق كمان."
    ]
   ],
   "progressKey": "backend-v1/validation"
  },
  {
   "title": "أكواد الحالة والردود",
   "goal": "تختار الحالة المناسبة لكل عملية.",
   "outcome": "خريطة عمليات لأكواد حالة.",
   "sections": [
    [
     "الفكرة",
     "الكود جزء من العقد: 200 نجاح، 201 إنشاء، 204 بدون محتوى، 400 طلب غلط، 401 بدون مصادقة، 403 ممنوع، 404 غير موجود، 409 تعارض، 422 فشل تحقق، 429 محاولات كتير."
    ],
    [
     "الجسم",
     "رد ناجح بيرجع المورد أو قائمة مع بيانات تقسيم. رد خطأ بيرجع كود ورسالة. الثبات ده بيخلي الواجهة أبسط."
    ],
    [
     "التفاصيل",
     "204 معناه مفيش جسم أصلًا، فمتكتبش جسم معاه. والـ201 بييجي مع مكان المورد الجديد لما ينفع."
    ],
    [
     "شغّله على جهازك",
     "المثال بيشتغل زي ما هو. جرّبه في node أو في المعاينة وشوف الخريطة."
    ]
   ],
   "code": "const map = {\n  list: 200, read: 200, create: 201, update: 200, remove: 204,\n  badInput: 400, noAuth: 401, forbidden: 403, missing: 404, conflict: 409, invalid: 422, tooMany: 429\n};\n\nfunction respond(op, data) {\n  const status = map[op];\n  if (!status) return { status: 500, body: { code: \"unknown_op\" } };\n  if (status === 204) return { status, body: null };\n  if (status >= 400) return { status, body: { code: op, message: \"خطأ: \" + op } };\n  return { status, body: data };\n}\n\nconsole.log(respond(\"create\", { id: 1 }));\nconsole.log(respond(\"remove\"));\nconsole.log(respond(\"missing\"));\nconsole.log(respond(\"list\", []));\nconsole.log(\"كود غير معروف:\", respond(\"weird\").status);",
   "tasks": [
    {
     "prompt": "أضف عملية publish بكود 202.",
     "hint": "إضافة للخريطة.",
     "solution": "publish: 202",
     "criteria": "الرد بيرجع 202."
    },
    {
     "prompt": "ارفض أي عملية مش في الخريطة بـ501.",
     "hint": "بدل 500.",
     "solution": "return { status: 501, body: { code: \"not_implemented\" } };",
     "criteria": "الحالة 501 ظاهرة."
    }
   ],
   "checks": [
    "أستخدم 201 للإنشاء.",
    "204 بدون جسم."
   ],
   "questions": [
    [
     "204 معها جسم؟",
     [
      "اختياري",
      "أيوه",
      "لأ"
     ],
     2,
     "بدون محتوى."
    ],
    [
     "فشل تحقق يرجّع؟",
     [
      "204",
      "422",
      "500"
     ],
     1,
     "الطلب مفهوم لكن البيانات غلط."
    ]
   ],
   "progressKey": "backend-v1/status-codes"
  },
  {
   "title": "تصميم REST",
   "goal": "تصمم موارد ومسارات واضحة.",
   "outcome": "خريطة موارد بمسارات وأفعال.",
   "sections": [
    [
     "الفكرة",
     "REST بيتعامل مع الموارد: المسار اسم المورد، والفعل هو الطريقة. `/tasks` مورد، و`POST /tasks` إنشاء، و`PATCH /tasks/1` تعديل جزئي."
    ],
    [
     "التسمية",
     "أسماء جمع، بدون أفعال في المسار، وبمستويات منطقية: `/projects/3/tasks`. الأفعال تبقى في الطريقة، مش في الرابط."
    ],
    [
     "الاستثناءات",
     "بعض العمليات مش مورد بسيط، زي تأكيد طلب أو تشغيل مهمة. ساعتها مسار فرعي واضح أفضل من تسمية ملتوية."
    ],
    [
     "شغّله على جهازك",
     "نفس الخريطة بتتطبق في Express بـapp.get/post/patch/delete. المثال بيطبع الخريطة."
    ]
   ],
   "code": "const routes = [\n  [\"GET\", \"/tasks\", \"قائمة المهام\"],\n  [\"POST\", \"/tasks\", \"إنشاء مهمة\"],\n  [\"GET\", \"/tasks/:id\", \"مهمة واحدة\"],\n  [\"PATCH\", \"/tasks/:id\", \"تعديل جزئي\"],\n  [\"PUT\", \"/tasks/:id\", \"استبدال كامل\"],\n  [\"DELETE\", \"/tasks/:id\", \"حذف\"],\n  [\"GET\", \"/projects/:id/tasks\", \"مهام مشروع\"],\n  [\"POST\", \"/tasks/:id/complete\", \"تأكيد الإنجاز\"]\n];\n\nroutes.forEach(([m, p, d]) => console.log(m.padEnd(6), p.padEnd(24), d));\n\nconst bad = routes.filter(([, p]) => /get|create|update|delete/i.test(p));\nconsole.log(\"مسارات فيها أفعال:\", bad.length);",
   "tasks": [
    {
     "prompt": "أضف مسار أرشفة لمهمة.",
     "hint": "فعل فرعي.",
     "solution": "[\"POST\", \"/tasks/:id/archive\", \"أرشفة\"]",
     "criteria": "المسار منطقي وواضح."
    },
    {
     "prompt": "صلّح مسار /getTasks.",
     "hint": "اسم جمع + طريقة GET.",
     "solution": "[\"GET\", \"/tasks\", \"قائمة المهام\"]",
     "criteria": "مفيش فعل في المسار."
    }
   ],
   "checks": [
    "أستخدم أسماء جمع.",
    "الأفعال في الطريقة مش المسار."
   ],
   "questions": [
    [
     "PATCH بيعمل إيه؟",
     [
      "حذف",
      "استبدال كامل",
      "تعديل جزئي"
     ],
     2,
     "PUT للاستبدال."
    ],
    [
     "مسار /tasks/1/complete؟",
     [
      "خطأ",
      "ممنوع دايمًا",
      "مقبول لعملية خاصة"
     ],
     2,
     "استثناء واضح."
    ]
   ],
   "progressKey": "backend-v1/rest-design"
  },
  {
   "title": "REST: موارد وعلاقات",
   "goal": "تربط الموارد ببعضها.",
   "outcome": "مهام مرتبطة بمستخدم ومشروع.",
   "sections": [
    [
     "الفكرة",
     "العلاقة بتظهر في المسار وفي الشكل: مهمة لها ownerId وprojectId. المسار المتداخل بيعبر عن الملكية، والشكل بيعبر عن البيانات."
    ],
    [
     "الفلترة",
     "قائمة فرعية زي `/projects/3/tasks` بترجع مهام المشروع فقط. أي فلتر تاني (حالة، بحث) بيبقى في الاستعلام مش في مسار جديد."
    ],
    [
     "المرجع",
     "الرد بيرجع معرّفات المراجع، وممكن كائنات مختصرة عند الحاجة. تضخيم الرد بكل العلاقات بيبطأ وبيصعّب التحديث."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي موردين وعلاقة بينهم. في Express نفس المنطق جوه معالجات."
    ]
   ],
   "code": "const users = [{ id: 1, name: \"سارة\" }];\nconst projects = [{ id: 3, name: \"موقع\", ownerId: 1 }];\nconst tasks = [\n  { id: 10, title: \"تصميم\", projectId: 3, ownerId: 1, done: false },\n  { id: 11, title: \"برمجة\", projectId: 3, ownerId: 1, done: true },\n  { id: 12, title: \"اختبار\", projectId: 4, ownerId: 1, done: false }\n];\n\nfunction listTasks(projectId, query = {}) {\n  let out = tasks.filter(t => t.projectId === projectId);\n  if (query.done === true) out = out.filter(t => t.done);\n  return out.map(t => ({ id: t.id, title: t.title, done: t.done, owner: users.find(u => u.id === t.ownerId)?.name }));\n}\n\nconsole.log(\"مشروع 3:\", listTasks(3));\nconsole.log(\"مشروع 3 المكتمل:\", listTasks(3, { done: true }).length);\nconsole.log(\"مشروع 4:\", listTasks(4).length, \"مهمة\");\nconsole.log(\"المشروع:\", projects[0].name);",
   "tasks": [
    {
     "prompt": "أضف فلتر بحث بالعنوان.",
     "hint": "includes.",
     "solution": "if (query.q) out = out.filter(t => t.title.includes(query.q));",
     "criteria": "البحث بيقلل النتائج."
    },
    {
     "prompt": "امنع إرجاع مهام مشروع مش موجود.",
     "hint": "فحص projects.",
     "solution": "if (!projects.some(p => p.id === projectId)) return { status: 404 };",
     "criteria": "المشروع المجهول بيرجع 404."
    }
   ],
   "checks": [
    "أعبر عن العلاقة في المسار والشكل.",
    "أستخدم الاستعلام للفلاتر."
   ],
   "questions": [
    [
     "فلتر الحالة مكانه؟",
     [
      "الاستعلام",
      "مسار جديد",
      "جسم الطلب"
     ],
     0,
     "الفلترة مش مورد جديد."
    ],
    [
     "كل العلاقات في كل رد؟",
     [
      "مطلوب",
      "أيوه",
      "لأ"
     ],
     2,
     "بيبطأ وبيصعّب."
    ]
   ],
   "progressKey": "backend-v1/rest-resources"
  },
  {
   "title": "قواعد البيانات العلائقية",
   "goal": "تفهم الجدول والصف والعمود.",
   "outcome": "تعرف ليه SQL مش ملف JSON.",
   "sections": [
    [
     "الفكرة",
     "قاعدة البيانات العلائقية بتنظم البيانات في جداول: صفوف وأعمدة، وكل عمود له نوع. العلاقات بتتبني بمعرّفات، والقاعدة بتضمن الصحة."
    ],
    [
     "ليه",
     "الملف بيبقى بطيء ومتعارض مع أكتر من طلب. القاعدة بتوفر معاملات واستعلامات وقيود. ده الفرق بين تطبيق تعليمي وتطبيق بيشتغل."
    ],
    [
     "الأنواع",
     "text للنصوص، integer للأرقام، boolean للحالة، timestamp للوقت، uuid للمعرّفات. النوع الصح بيمنع أخطاء مبكرة."
    ],
    [
     "شغّله على جهازك",
     "ثبّت PostgreSQL، واعمل قاعدة بـ`createdb app`، واتصل بـ`psql app`. المثال بيحاكي جدول في الذاكرة."
    ]
   ],
   "code": "// جدول محاكاة: نفس فكرة الصفوف والأعمدة\nconst tasks = [\n  { id: 1, title: \"تصميم\", done: false, created_at: \"2026-12-01\" },\n  { id: 2, title: \"برمجة\", done: true, created_at: \"2026-12-02\" }\n];\n\nconst columns = [\n  { name: \"id\", type: \"integer\", pk: true },\n  { name: \"title\", type: \"text\", nullable: false },\n  { name: \"done\", type: \"boolean\", default: false },\n  { name: \"created_at\", type: \"timestamp\" }\n];\n\nconsole.log(\"الأعمدة:\", columns.map(c => c.name + \":\" + c.type).join(\", \"));\nconsole.log(\"عدد الصفوف:\", tasks.length);\nconsole.log(\"صف:\", tasks[0]);\n\n// المكافئ الحقيقي:\nconsole.log(\"SQL: CREATE TABLE tasks (id serial PRIMARY KEY, title text NOT NULL, done boolean DEFAULT false, created_at timestamptz DEFAULT now());\");",
   "tasks": [
    {
     "prompt": "أضف عمود priority رقمي بقيمة افتراضية 1.",
     "hint": "عنصر في الأعمدة.",
     "solution": "{ name: \"priority\", type: \"integer\", default: 1 }",
     "criteria": "العمود ظاهر في القائمة."
    },
    {
     "prompt": "امنع صف بدون title في المحاكاة.",
     "hint": "فحص قبل الإضافة.",
     "solution": "if (!row.title) throw new Error(\"title مطلوب\");",
     "criteria": "الصف الفاضي بيرفض."
    }
   ],
   "checks": [
    "أعرف الفرق بين الجدول والملف.",
    "أختار النوع المناسب لكل عمود."
   ],
   "questions": [
    [
     "معرّف الصف عادةً؟",
     [
      "مفتاح أساسي",
      "نص حر",
      "مش لازم"
     ],
     0,
     "المفتاح بيميز الصف."
    ],
    [
     "ملف JSON كقاعدة بيانات؟",
     [
      "بيتعارض مع الطلبات المتزامنة",
      "أسرع",
      "أأمن"
     ],
     0,
     "مفيش معاملات ولا قيود."
    ]
   ],
   "progressKey": "backend-v1/sql-intro"
  },
  {
   "title": "إنشاء الجداول والقيود",
   "goal": "تكتب CREATE TABLE بقيود صح.",
   "outcome": "جدول بقيود NOT NULL وUNIQUE وCHECK.",
   "sections": [
    [
     "الفكرة",
     "القيود بتحمي البيانات من الداخل: NOT NULL بيمنع الفراغ، UNIQUE بيمنع التكرار، CHECK بيفرض شرط، والمفتاح الأجنبي بيربط الجداول."
    ],
    [
     "المفتاح الأجنبي",
     "`REFERENCES users(id) ON DELETE CASCADE` معناه إن حذف المستخدم بيحذف مهامه. الاختيار ده قرار عمل، مش تفصيلة تقنية."
    ],
    [
     "الترحيلات",
     "كل تغيير في الشكل بيتكتب في ملف ترحيل. القاعدة بتتغير بنفس الترتيب على كل بيئة، والتراجع ممكن."
    ],
    [
     "شغّله على جهازك",
     "شغل CREATE TABLE في psql وشوف `\\d tasks`. المثال بيطبع الجملة ويتحقق من القيود في محاكاة."
    ]
   ],
   "code": "const ddl = `CREATE TABLE tasks (\n  id serial PRIMARY KEY,\n  title text NOT NULL CHECK (length(title) BETWEEN 2 AND 120),\n  done boolean NOT NULL DEFAULT false,\n  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,\n  created_at timestamptz NOT NULL DEFAULT now(),\n  UNIQUE (user_id, title)\n);`;\n\nconst constraints = [\"NOT NULL title\", \"UNIQUE (user_id, title)\", \"CHECK طول العنوان\", \"FK user_id → users\", \"DEFAULT done=false\"];\nconsole.log(ddl);\nconsole.log(\"القيود:\", constraints.length);\n\nfunction insert(row) {\n  if (!row.title || row.title.length < 2 || row.title.length > 120) return { ok: false, error: \"طول العنوان\" };\n  if (row.user_id == null) return { ok: false, error: \"user_id مطلوب\" };\n  return { ok: true, row: { done: false, ...row } };\n}\n\nconsole.log(insert({ title: \"مهمة\", user_id: 1 }));\nconsole.log(insert({ title: \"أ\", user_id: 1 }));\nconsole.log(insert({ title: \"مهمة\" }));",
   "tasks": [
    {
     "prompt": "أضف قيد يمنع عنوان فيه مسافات فقط.",
     "hint": "trim في الفحص.",
     "solution": "if (!row.title.trim()) return { ok: false, error: \"عنوان فاضي\" };",
     "criteria": "المسافات فقط بترفض."
    },
    {
     "prompt": "غير سلوك الحذف لـRESTRICT واشرح الفرق.",
     "hint": "بدل CASCADE.",
     "solution": "REFERENCES users(id) ON DELETE RESTRICT",
     "criteria": "الحذف بيوقف لو فيه مهام."
    }
   ],
   "checks": [
    "أستخدم NOT NULL وUNIQUE.",
    "أقرر سلوك الحذف بالقصد."
   ],
   "questions": [
    [
     "ON DELETE CASCADE؟",
     [
      "يمنع الحذف",
      "يحذف الأبناء",
      "يترك orphans"
     ],
     1,
     "قرار عمل صريح."
    ],
    [
     "CHECK بيفيد في إيه؟",
     [
      "نسخ احتياطي",
      "تسريع",
      "فرض شرط على القيمة"
     ],
     2,
     "صحة البيانات من الداخل."
    ]
   ],
   "progressKey": "backend-v1/sql-tables"
  },
  {
   "title": "الإدخال والتعديل",
   "goal": "تكتب INSERT وUPDATE بأمان.",
   "outcome": "إدخال بقيم مربوطة وتحديث محدود.",
   "sections": [
    [
     "الفكرة",
     "`INSERT INTO tasks (title, user_id) VALUES ($1, $2) RETURNING *` بيرجع الصف الجديد. القيم المربوطة ($1) بتمنع حقن SQL وبتخلي الأنواع صح."
    ],
    [
     "التحديث",
     "`UPDATE` بدون `WHERE` بيعدل كل الصفوف. الشرط ضروري، ومعه `RETURNING` عشان تعرف إيه اللي اتغير."
    ],
    [
     "العدد",
     "`rowCount` بيقولك كم صف اتأثر. لو صفر، المورد مش موجود أو مش ملك المستخدم، والرد يبقى 404."
    ],
    [
     "شغّله على جهازك",
     "نفس الجملة بتتنفذ بـ`pool.query(text, values)`. المثال بيحاكي التنفيذ والنتيجة."
    ]
   ],
   "code": "const db = [{ id: 1, title: \"قديمة\", user_id: 1 }];\nlet seq = 1;\n\nfunction query(sql, values = []) {\n  if (sql.startsWith(\"INSERT\")) {\n    const row = { id: ++seq, title: values[0], user_id: values[1] };\n    db.push(row);\n    return { rowCount: 1, rows: [row], sql: \"INSERT ... RETURNING *\" };\n  }\n  if (sql.startsWith(\"UPDATE\")) {\n    const [title, id, user_id] = values;\n    const hit = db.filter(r => r.id === id && r.user_id === user_id);\n    hit.forEach(r => { r.title = title; });\n    return { rowCount: hit.length, rows: hit, sql: \"UPDATE ... WHERE id=$2 AND user_id=$3\" };\n  }\n  return { rowCount: 0, rows: [] };\n}\n\nconsole.log(query(\"INSERT INTO tasks (title,user_id) VALUES ($1,$2) RETURNING *\", [\"جديدة\", 1]));\nconsole.log(query(\"UPDATE tasks SET title=$1 WHERE id=$2 AND user_id=$3 RETURNING *\", [\"معدلة\", 2, 1]));\nconsole.log(query(\"UPDATE tasks SET title=$1 WHERE id=$2 AND user_id=$3 RETURNING *\", [\"معدلة\", 2, 99]));\nconsole.log(\"الصفوف:\", db.length);",
   "tasks": [
    {
     "prompt": "أضف حماية من تعديل صف مستخدم تاني.",
     "hint": "شرط user_id.",
     "solution": "WHERE id=$2 AND user_id=$3",
     "criteria": "التعديل بيرجع صفر صفوف."
    },
    {
     "prompt": "أرجع 404 لو rowCount صفر.",
     "hint": "شرط على النتيجة.",
     "solution": "if (!res.rowCount) return { status: 404, body: \"غير موجود\" };",
     "criteria": "الرد 404 بيظهر."
    }
   ],
   "checks": [
    "أستخدم قيم مربوطة.",
    "أتحقق من rowCount."
   ],
   "questions": [
    [
     "UPDATE بدون WHERE؟",
     [
      "خطأ صياغة",
      "آمن",
      "يعدل كل الصفوف"
     ],
     2,
     "خطر حقيقي."
    ],
    [
     "RETURNING بيفيد في إيه؟",
     [
      "يسرع",
      "يرجع الصف المتأثر",
      "يحذف"
     ],
     1,
     "بيوفر استعلام تاني."
    ]
   ],
   "progressKey": "backend-v1/sql-write"
  },
  {
   "title": "الاستعلام والفلترة",
   "goal": "تكتب SELECT بشرط وترتيب وحد.",
   "outcome": "استعلام بيرجع صفحة مرتبة.",
   "sections": [
    [
     "الفكرة",
     "`SELECT` بيحدد الأعمدة، و`WHERE` الشرط، و`ORDER BY` الترتيب، و`LIMIT/OFFSET` التقسيم. الأربعة دول أساس أي قائمة في واجهة."
    ],
    [
     "الحقن",
     "أي قيمة من المستخدم بتبقى معامل مربوط، مش نص مدموج. المدموج بيفتح حقن SQL، وده أخطر خطأ في الباك إند."
    ],
    [
     "الأداء",
     "الترتيب على عمود مفهرس أسرع بكتير. `SELECT *` بيجيب أعمدة مش محتاجة وبيبطأ النقل."
    ],
    [
     "شغّله على جهازك",
     "جرب `SELECT id,title FROM tasks WHERE done=false ORDER BY created_at DESC LIMIT 20;` في psql. المثال بيحاكي نفس النتيجة."
    ]
   ],
   "code": "const tasks = Array.from({ length: 30 }, (_, i) => ({ id: i + 1, title: \"مهمة \" + (i + 1), done: i % 3 === 0, created_at: i }));\n\nfunction select({ done, limit = 5, offset = 0 }) {\n  let rows = tasks.slice();\n  if (done !== undefined) rows = rows.filter(r => r.done === done);\n  rows.sort((a, b) => b.created_at - a.created_at);\n  return { rows: rows.slice(offset, offset + limit), total: rows.length };\n}\n\nconsole.log(\"SQL: SELECT id,title FROM tasks WHERE done=$1 ORDER BY created_at DESC LIMIT $2 OFFSET $3;\");\nconsole.log(\"غير المكتمل:\", select({ done: false, limit: 3 }));\nconsole.log(\"الصفحة التانية:\", select({ done: false, limit: 3, offset: 3 }).rows.map(r => r.id));\nconsole.log(\"العدد الكلي:\", select({ done: false }).total);",
   "tasks": [
    {
     "prompt": "أضف ترتيب أبجدي بدل الأحدث.",
     "hint": "localeCompare.",
     "solution": "rows.sort((a, b) => a.title.localeCompare(b.title));",
     "criteria": "الترتيب بيتغير."
    },
    {
     "prompt": "أرجع عدد كلي منفصل للصفحات.",
     "hint": "total.",
     "solution": "const total = rows.length;",
     "criteria": "العدد بيظهر مع الصفحة."
    }
   ],
   "checks": [
    "أستخدم معاملات مربوطة.",
    "أحدد الأعمدة المطلوبة."
   ],
   "questions": [
    [
     "دمج قيمة في نص SQL؟",
     [
      "مقبول",
      "خطر حقن",
      "أسرع"
     ],
     1,
     "لازم معامل مربوط."
    ],
    [
     "OFFSET كبير؟",
     [
      "أسرع",
      "أبطأ",
      "مفيش فرق"
     ],
     1,
     "القاعدة بتقرا وتتخطى."
    ]
   ],
   "progressKey": "backend-v1/sql-select"
  },
  {
   "title": "الربط بين الجداول (JOIN)",
   "goal": "تكتب JOIN وتقرا النتيجة.",
   "outcome": "استعلام بيرجع بيانات من جدولين.",
   "sections": [
    [
     "الفكرة",
     "`JOIN` بيربط صفوف جدولين بشرط. `INNER JOIN` بيرجع المتطابق فقط، و`LEFT JOIN` بيرجع كل صفوف الشمال مع الفراغ لو مفيش تطابق."
    ],
    [
     "الاختيار",
     "مستخدم عنده مهام؟ INNER. مستخدمين حتى بدون مهام؟ LEFT. الاختيار بيغير النتيجة، مش التفاصيل."
    ],
    [
     "الأسماء",
     "استخدم alias قصير (`t` و`u`) وحدد الأعمدة بالجدول. بدون تحديد، عمود id بيبقى غامض وبيسبب خطأ."
    ],
    [
     "شغّله على جهازك",
     "`SELECT t.id, t.title, u.name FROM tasks t JOIN users u ON u.id = t.user_id;` في psql. المثال بيحاكي النتيجة."
    ]
   ],
   "code": "const users = [{ id: 1, name: \"سارة\" }, { id: 2, name: \"عمر\" }];\nconst tasks = [{ id: 10, title: \"تصميم\", user_id: 1 }, { id: 11, title: \"برمجة\", user_id: 1 }];\n\nfunction innerJoin() {\n  const out = [];\n  for (const t of tasks) for (const u of users) if (u.id === t.user_id) out.push({ id: t.id, title: t.title, name: u.name });\n  return out;\n}\n\nfunction leftJoin() {\n  const out = [];\n  for (const u of users) {\n    const mine = tasks.filter(t => t.user_id === u.id);\n    if (!mine.length) out.push({ name: u.name, title: null });\n    mine.forEach(t => out.push({ name: u.name, title: t.title }));\n  }\n  return out;\n}\n\nconsole.log(\"INNER:\", innerJoin());\nconsole.log(\"LEFT:\", leftJoin());\nconsole.log(\"الفرق:\", leftJoin().length - innerJoin().length, \"صف\");",
   "tasks": [
    {
     "prompt": "أضف عدّاد مهام لكل مستخدم في LEFT JOIN.",
     "hint": "count.",
     "solution": "out.push({ name: u.name, tasks: tasks.filter(t => t.user_id === u.id).length });",
     "criteria": "المستخدم بدون مهام بيظهر بصفر."
    },
    {
     "prompt": "أضف شرط على مهام غير مكتملة فقط.",
     "hint": "filter قبل الربط.",
     "solution": "const mine = tasks.filter(t => t.user_id === u.id && !t.done);",
     "criteria": "النتيجة بتقل."
    }
   ],
   "checks": [
    "أفرق INNER من LEFT.",
    "أحدد الأعمدة بالجدول."
   ],
   "questions": [
    [
     "LEFT JOIN بيرجع؟",
     [
      "المتطابق فقط",
      "كل صفوف الشمال",
      "كل حاجة"
     ],
     1,
     "مع null لو مفيش تطابق."
    ],
    [
     "عمود id بدون تحديد جدول؟",
     [
      "أسرع",
      "غامض",
      "مطلوب"
     ],
     1,
     "لازم alias."
    ]
   ],
   "progressKey": "backend-v1/sql-joins"
  },
  {
   "title": "العلاقات والمفاتيح الأجنبية",
   "goal": "تصمم علاقة واحد لكثير.",
   "outcome": "جداول مترابطة بمعرّفات صحيحة.",
   "sections": [
    [
     "الفكرة",
     "واحد لكثير: المفتاح الأجنبي في جدول الكتير. كثير لكثير: جدول وسيط فيه مفتاحين. التصميم ده بيمنع التكرار ويحفظ الصحة."
    ],
    [
     "الاختيار",
     "خزّن المعلومة في مكان واحد فقط. اسم المستخدم في جدول المستخدمين، والمهمة بتحمل user_id بس. التكرار بيخلق تناقض."
    ],
    [
     "الحذف",
     "حدد سلوك الحذف: cascade أو restrict أو set null. القرار بيعتمد على معنى البيانات، وبيتكتب في الترحيل."
    ],
    [
     "شغّله على جهازك",
     "شوف `\\d tasks` للتأكد من وجود المفتاح الأجنبي. المثال بيحاكي التحقق من الصحة."
    ]
   ],
   "code": "const users = new Map([[1, \"سارة\"], [2, \"عمر\"]]);\nconst tasks = [];\nconst tags = new Map([[1, \"عاجل\"]]);\nconst taskTags = [];\n\nfunction addTask(t) {\n  if (!users.has(t.user_id)) return { ok: false, error: \"مستخدم غير موجود\" };\n  tasks.push({ id: tasks.length + 1, ...t });\n  return { ok: true, id: tasks.length };\n}\nfunction addTag(taskId, tagId) {\n  if (!tasks.some(t => t.id === taskId)) return { ok: false, error: \"مهمة غير موجودة\" };\n  if (!tags.has(tagId)) return { ok: false, error: \"وسم غير موجود\" };\n  taskTags.push({ taskId, tagId });\n  return { ok: true };\n}\n\nconsole.log(addTask({ title: \"أ\", user_id: 1 }));\nconsole.log(addTask({ title: \"ب\", user_id: 9 }));\nconsole.log(addTag(1, 1));\nconsole.log(addTag(1, 5));\nconsole.log(\"جدول وسيط:\", taskTags);",
   "tasks": [
    {
     "prompt": "امنع ربط نفس الوسم مرتين.",
     "hint": "فحص قبل الإضافة.",
     "solution": "if (taskTags.some(x => x.taskId === taskId && x.tagId === tagId)) return { ok: false, error: \"مكرر\" };",
     "criteria": "التكرار بيرفض."
    },
    {
     "prompt": "احذف مهام مستخدم مع حذفه.",
     "hint": "محاكاة cascade.",
     "solution": "tasks.filter(t => t.user_id === id)",
     "criteria": "المهام بتتشال مع المستخدم."
    }
   ],
   "checks": [
    "أستخدم جدول وسيط لكثير لكثير.",
    "أمنع بيانات مكررة."
   ],
   "questions": [
    [
     "واحد لكثير بيتعمل بـ؟",
     [
      "جدول وسيط",
      "نص JSON",
      "مفتاح أجنبي في جدول الكتير"
     ],
     2,
     "المعرّف بيربط."
    ],
    [
     "تكرار اسم المستخدم في المهام؟",
     [
      "بيخلق تناقض",
      "مطلوب",
      "أسرع"
     ],
     0,
     "مصدر واحد للحقيقة."
    ]
   ],
   "progressKey": "backend-v1/sql-relations"
  },
  {
   "title": "الفهارس والأداء",
   "goal": "تعرف إمتى تحتاج فهرس.",
   "outcome": "فهرس على عمود الفلترة بيقلل القراءة.",
   "sections": [
    [
     "الفكرة",
     "الفهرس ترتيب إضافي بيخلي البحث على عمود سريع. الفلترة والترتيب والربط هي اللي بتستفيد. الفهرس بيكلف كتابة أبطأ ومساحة."
    ],
    [
     "الشرح",
     "`EXPLAIN ANALYZE` بيوريك هل القاعدة بتستخدم الفهرس ولا بتقرا الجدول كله. القياس قبل إضافة أي فهرس."
    ],
    [
     "التركيب",
     "فهرس مركب على (user_id, created_at) بيخدم الفلترة والترتيب مع بعض. ترتيب الأعمدة في الفهرس مهم."
    ],
    [
     "شغّله على جهازك",
     "`CREATE INDEX idx_tasks_user ON tasks (user_id, created_at DESC);` ثم `EXPLAIN ANALYZE SELECT ...`. المثال بيحاكي الفرق في عدد المقارنات."
    ]
   ],
   "code": "const rows = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, user_id: i % 50, created_at: i }));\n\nfunction scan(userId) { let n = 0; const out = []; for (const r of rows) { n++; if (r.user_id === userId) out.push(r); } return { found: out.length, compares: n }; }\n\nconst index = new Map();\nrows.forEach(r => { const k = r.user_id; if (!index.has(k)) index.set(k, []); index.get(k).push(r); });\nfunction indexed(userId) { const hit = index.get(userId) || []; return { found: hit.length, compares: hit.length }; }\n\nconsole.log(\"بدون فهرس:\", scan(7));\nconsole.log(\"بفهرس:\", indexed(7));\nconsole.log(\"SQL: CREATE INDEX idx_tasks_user ON tasks (user_id, created_at DESC);\");\nconsole.log(\"الفرق في المقارنات:\", scan(7).compares - indexed(7).compares);",
   "tasks": [
    {
     "prompt": "أضف فهرس على done.",
     "hint": "خريطة مشابهة.",
     "solution": "const byDone = new Map(); rows.forEach(r => { ... })",
     "criteria": "البحث على done بيبقى مباشر."
    },
    {
     "prompt": "اشرح إمتى الفهرس بيضر.",
     "hint": "كتابة كثيرة.",
     "solution": "// جداول بتتكتب كثير بتبطأ مع كل فهرس زيادة",
     "criteria": "الشرح بيذكر تكلفة الكتابة."
    }
   ],
   "checks": [
    "أقيس بـEXPLAIN قبل إضافة فهرس.",
    "أعرف تكلفة الفهرس."
   ],
   "questions": [
    [
     "الفهرس بيسرع؟",
     [
      "الكتابة",
      "كل حاجة",
      "القراءة بشرط"
     ],
     2,
     "الكتابة بتبطأ."
    ],
    [
     "ترتيب أعمدة الفهرس؟",
     [
      "مش مهم",
      "مهم",
      "عشوائي"
     ],
     1,
     "بيحدد الاستفادة."
    ]
   ],
   "progressKey": "backend-v1/sql-indexes"
  },
  {
   "title": "التجميع (aggregate)",
   "goal": "تحسب أعداد ومجموعات.",
   "outcome": "استعلام بيرجع إحصاءات لكل مستخدم.",
   "sections": [
    [
     "الفكرة",
     "`COUNT` و`SUM` و`AVG` و`GROUP BY` بتحسب ملخصات. `HAVING` بيفلتر بعد التجميع، و`WHERE` قبله. الفرق بينهم سؤال شائع."
    ],
    [
     "العدد",
     "`COUNT(*)` بيعد الصفوف، و`COUNT(col)` بيعد القيم غير الفاضية. النتيجة بتختلف، والاختيار حسب السؤال."
    ],
    [
     "الاستخدام",
     "لوحة الأرقام في الواجهة بتتبني من استعلام تجميع واحد، مش من تحميل كل الصفوف وعدّها في الكود."
    ],
    [
     "شغّله على جهازك",
     "`SELECT user_id, count(*) FROM tasks GROUP BY user_id HAVING count(*) > 2;`. المثال بيحاكي نفس الحساب."
    ]
   ],
   "code": "const tasks = [\n  { user_id: 1, done: true }, { user_id: 1, done: false }, { user_id: 1, done: true },\n  { user_id: 2, done: false }, { user_id: 3, done: true }, { user_id: 3, done: true }, { user_id: 3, done: true }\n];\n\nfunction groupBy(rows, keyFn) {\n  const m = new Map();\n  rows.forEach(r => { const k = keyFn(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); });\n  return m;\n}\n\nconst perUser = [...groupBy(tasks, t => t.user_id)].map(([user_id, list]) => ({\n  user_id, total: list.length, done: list.filter(t => t.done).length\n}));\n\nconsole.log(\"لكل مستخدم:\", perUser);\nconsole.log(\"HAVING > 2:\", perUser.filter(r => r.total > 2));\nconsole.log(\"الإجمالي:\", tasks.length, \"| المكتمل:\", tasks.filter(t => t.done).length);\nconsole.log(\"SQL: SELECT user_id, count(*) AS total FROM tasks GROUP BY user_id HAVING count(*) > 2;\");",
   "tasks": [
    {
     "prompt": "أضف نسبة الإنجاز لكل مستخدم.",
     "hint": "done/total.",
     "solution": "pct: Math.round(list.filter(t => t.done).length / list.length * 100)",
     "criteria": "النسبة ظاهرة لكل صف."
    },
    {
     "prompt": "افلتر المستخدمين اللي نسبتهم 100%.",
     "hint": "filter بعد الحساب.",
     "solution": "perUser.filter(r => r.done === r.total)",
     "criteria": "النتيجة بتحتوي المكتمل فقط."
    }
   ],
   "checks": [
    "أستخدم GROUP BY للوحات الأرقام.",
    "أفرق WHERE من HAVING."
   ],
   "questions": [
    [
     "HAVING بيفلتر إمتى؟",
     [
      "قبله",
      "بعد التجميع",
      "بعد الترتيب"
     ],
     1,
     "WHERE قبله."
    ],
    [
     "COUNT(col) بيفرق عن COUNT(*)؟",
     [
      "أيوه، بيتجاهل null",
      "أسرع",
      "لأ"
     ],
     0,
     "القيم الفاضية مش بتتحسب."
    ]
   ],
   "progressKey": "backend-v1/sql-aggregate"
  },
  {
   "title": "node-postgres: الاتصال",
   "goal": "تتصل بقاعدة من Node.",
   "outcome": "استعلام بيرجع صفوف من القاعدة.",
   "sections": [
    [
     "الفكرة",
     "مكتبة pg بتوفر Pool وClient. الاستعلام بـ`pool.query(text, values)` بيرجع rows وrowCount. القيم المربوطة هي الأسلوب الوحيد الآمن."
    ],
    [
     "الإعداد",
     "الاتصال بيتقرأ من DATABASE_URL. SSL مطلوب في الاستضافات المُدارة، وممكن يكون إجباري. الإعداد الصح بيوفر ساعات تشخيص."
    ],
    [
     "الأنواع",
     "القاعدة بترجع نصوص وتواريخ حسب النوع. التواريخ بترجع كائنات Date، وJSON بيرجع كائن. حوّل بالقصد قبل الإرسال."
    ],
    [
     "شغّله على جهازك",
     "`npm i pg` ثم Pool بـconnectionString، ثم `await pool.query(\"SELECT 1\")`. المثال بيحاكي Pool بـquery."
    ]
   ],
   "code": "// محاكاة Pool بنفس الشكل: query(text, values) → { rows, rowCount }\nconst rows = [{ id: 1, title: \"أ\" }];\nconst pool = {\n  async query(text, values = []) {\n    if (/SELECT 1/.test(text)) return { rows: [{ \"?column?\": 1 }], rowCount: 1 };\n    if (/SELECT id,title FROM tasks/.test(text)) return { rows, rowCount: rows.length };\n    if (/INSERT/.test(text)) return { rows: [{ id: 2, title: values[0] }], rowCount: 1 };\n    return { rows: [], rowCount: 0 };\n  }\n};\n\n(async () => {\n  const ping = await pool.query(\"SELECT 1\");\n  console.log(\"الاتصال:\", ping.rows[0]);\n\n  const list = await pool.query(\"SELECT id,title FROM tasks WHERE user_id = $1\", [1]);\n  console.log(\"الصفوف:\", list.rows, \"| العدد:\", list.rowCount);\n\n  const ins = await pool.query(\"INSERT INTO tasks (title) VALUES ($1) RETURNING *\", [\"ب\"]);\n  console.log(\"إدخال:\", ins.rows[0]);\n\n  console.log(\"الرابط:\", \"postgres://user:pass@host:5432/db\");\n})();",
   "tasks": [
    {
     "prompt": "أضف استعلام يرجع صف واحد فقط.",
     "hint": "LIMIT 1.",
     "solution": "pool.query(\"SELECT id FROM tasks LIMIT 1\")",
     "criteria": "النتيجة صف واحد."
    },
    {
     "prompt": "أغلق الاتصال عند إيقاف السيرفر.",
     "hint": "pool.end.",
     "solution": "process.on(\"SIGTERM\", () => pool.end());",
     "criteria": "الإغلاق صريح."
    }
   ],
   "checks": [
    "أستخدم Pool مش اتصال لكل طلب.",
    "أمرر القيم كمعاملات."
   ],
   "questions": [
    [
     "Pool بيفيد في إيه؟",
     [
      "تشفير",
      "إعادة استخدام الاتصالات",
      "نسخ احتياطي"
     ],
     1,
     "الاتصال مكلف."
    ],
    [
     "SSL في الاستضافة؟",
     [
      "غالبًا مطلوب",
      "ممنوع",
      "اختياري دايمًا"
     ],
     0,
     "بيتحقق من الخادم."
    ]
   ],
   "progressKey": "backend-v1/node-postgres"
  },
  {
   "title": "Pool وإدارة الاتصالات",
   "goal": "تضبط حجم الاتصالات.",
   "outcome": "تكوين Pool آمن للسيرفر.",
   "sections": [
    [
     "الفكرة",
     "كل اتصال بيستهلك ذاكرة على القاعدة. Pool بحجم صغير بيخدم طلبات كثيرة بالطابور. الحجم الكبير بيستهلك موارد وبيبطأ الكل."
    ],
    [
     "الحجم",
     "قاعدة شائعة: عدد قليل لكل نسخة سيرفر، ويفضل أقل من الحد الأقصى للقاعدة. زود النسخ يزود الاتصالات، فالحساب بيبقى على مستوى النظام."
    ],
    [
     "المهلة",
     "حدد مهلة للاستعلام ومهلة للاتصال. بدون مهل، الطلب المعلق بيمسك اتصال ويستهلك الموارد بدون فايدة."
    ],
    [
     "شغّله على جهازك",
     "`new Pool({ connectionString, max: 10, idleTimeoutMillis: 30000 })`. المثال بيحاكي طابور الاتصالات."
    ]
   ],
   "code": "class FakePool {\n  constructor(max) { this.max = max; this.active = 0; this.queue = []; this.peak = 0; }\n  async query(ms = 30) {\n    if (this.active >= this.max) await new Promise(r => this.queue.push(r));\n    this.active++; this.peak = Math.max(this.peak, this.active);\n    await new Promise(r => setTimeout(r, ms));\n    this.active--;\n    if (this.queue.length) this.queue.shift()();\n    return { ok: true };\n  }\n}\n\n(async () => {\n  const pool = new FakePool(3);\n  const t0 = Date.now();\n  await Promise.all(Array.from({ length: 12 }, () => pool.query(20)));\n  console.log(\"12 استعلام على 3 اتصالات في\", Date.now() - t0, \"ms\");\n  console.log(\"أعلى استخدام:\", pool.peak, \"| الحد:\", pool.max);\n  console.log(\"الطابور فاضي:\", pool.queue.length === 0);\n})();",
   "tasks": [
    {
     "prompt": "قارن الزمن بحد 6 اتصالات.",
     "hint": "غير max.",
     "solution": "const pool = new FakePool(6);",
     "criteria": "الزمن بيقل والذروة بتزيد."
    },
    {
     "prompt": "أضف عدّاد للطلبات اللي استنت في الطابور.",
     "hint": "عداد في query.",
     "solution": "if (this.active >= this.max) this.waited++;",
     "criteria": "العدد ظاهر."
    }
   ],
   "checks": [
    "أضبط max بحساب.",
    "أحدد مهل للاستعلام."
   ],
   "questions": [
    [
     "Pool كبير دايمًا أفضل؟",
     [
      "مفيش فرق",
      "لأ",
      "أيوه"
     ],
     1,
     "بيستهلك موارد القاعدة."
    ],
    [
     "طلب معلق بدون مهلة؟",
     [
      "بيمسك اتصال",
      "مفيد",
      "بيتحرر"
     ],
     0,
     "لازم مهلة."
    ]
   ],
   "progressKey": "backend-v1/pool"
  },
  {
   "title": "المعاملات (transactions)",
   "goal": "تنفذ عمليات متعددة بأمان.",
   "outcome": "تحويل مبلغ بدون حالة نصف مكتملة.",
   "sections": [
    [
     "الفكرة",
     "المعاملة بتجمع عمليات: إما كلها تنجح أو كلها تترجع. `BEGIN` ثم العمليات ثم `COMMIT`، وعند الخطأ `ROLLBACK`."
    ],
    [
     "العميل",
     "المعاملة بتحتاج اتصال واحد مخصص (`pool.connect()`)، مش استعلامات على Pool. وإلا العمليات ممكن تتوزع على اتصالات مختلفة."
    ],
    [
     "الاستخدام",
     "استخدمها في أي عملية بتغير أكتر من صف أو جدول. التحويل بين حسابين المثال الكلاسيكي، وأي عملية مالية محتاجة معاملة."
    ],
    [
     "شغّله على جهازك",
     "`const c = await pool.connect(); try { await c.query(\"BEGIN\"); ... await c.query(\"COMMIT\"); } catch { await c.query(\"ROLLBACK\"); } finally { c.release(); }`. المثال بيحاكي."
    ]
   ],
   "code": "const accounts = { a: 100, b: 0 };\n\nfunction transfer(from, to, amount, failAfter) {\n  const snapshot = { ...accounts };\n  try {\n    if (accounts[from] < amount) throw new Error(\"رصيد غير كافي\");\n    accounts[from] -= amount;\n    if (failAfter) throw new Error(\"فشل في النص\");\n    accounts[to] += amount;\n    return { ok: true, accounts: { ...accounts } };\n  } catch (e) {\n    Object.assign(accounts, snapshot); // ROLLBACK\n    return { ok: false, error: e.message, accounts: { ...accounts } };\n  }\n}\n\nconsole.log(\"بداية:\", { ...accounts });\nconsole.log(transfer(\"a\", \"b\", 30, false));\nconsole.log(\"بعد النجاح:\", { ...accounts });\nconsole.log(transfer(\"a\", \"b\", 50, true));\nconsole.log(\"بعد التراجع:\", { ...accounts });\nconsole.log(\"المجموع ثابت:\", accounts.a + accounts.b === 100);",
   "tasks": [
    {
     "prompt": "أضف قيد يمنع الرصيد السالب.",
     "hint": "فحص قبل الخصم.",
     "solution": "if (accounts[from] - amount < 0) throw new Error(\"رصيد غير كافي\");",
     "criteria": "المحاولة بترفض وترجع الحالة."
    },
    {
     "prompt": "أضف سجل عمليات داخل المعاملة.",
     "hint": "مصفوفة وتراجع عنها.",
     "solution": "log.push({ from, to, amount }); // ومع التراجع اسحب آخر عنصر",
     "criteria": "السجل بيتطابق مع الحالة."
    }
   ],
   "checks": [
    "أستخدم اتصال واحد للمعاملة.",
    "أعمل rollback عند أي خطأ."
   ],
   "questions": [
    [
     "معاملة على Pool مباشرة؟",
     [
      "أسرع",
      "لأ، اتصال مخصص",
      "أيوه"
     ],
     1,
     "العمليات لازم على نفس الاتصال."
    ],
    [
     "بدون معاملة في التحويل؟",
     [
      "أسرع",
      "آمن",
      "ممكن يضيع مبلغ"
     ],
     2,
     "حالة نصف مكتملة."
    ]
   ],
   "progressKey": "backend-v1/transactions"
  },
  {
   "title": "المصادقة: الصورة الكاملة",
   "goal": "تفرق بين التسجيل والدخول والجلسة.",
   "outcome": "خريطة تدفق مصادقة كاملة.",
   "sections": [
    [
     "الفكرة",
     "التسجيل بينشئ حساب، الدخول بيتحقق من البيانات وبيديك اعتماد، وكل طلب بعده بيقدم الاعتماد ده. الفصل بين المراحل بيخلي كل جزء بسيط."
    ],
    [
     "الاعتماد",
     "إما جلسة على السيرفر مع كوكي، أو توكن موقّع مع العميل. الأول أسهل في الإلغاء، والتاني أنسب للـAPI والموبايل."
    ],
    [
     "الأمان",
     "كلمة المرور مش بتتخزن أبدًا كنص. التحقق من البريد، وحد المحاولات، وتسجيل الأجهزة، كلها طبقات مطلوبة في الإنتاج."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي التدفق كامل. في المشروع الحقيقي: جدول users، ومسار register، ومسار login، وmiddleware للمصادقة."
    ]
   ],
   "code": "const users = new Map();\nconst sessions = new Map();\n\nfunction register(email, pass) {\n  if (!email.includes(\"@\")) return { status: 400, body: \"بريد غير صالح\" };\n  if (String(pass).length < 8) return { status: 400, body: \"كلمة المرور قصيرة\" };\n  if (users.has(email)) return { status: 409, body: \"الحساب موجود\" };\n  users.set(email, { email, hash: \"hash(\" + pass + \")\" });\n  return { status: 201, body: { email } };\n}\n\nfunction login(email, pass) {\n  const u = users.get(email);\n  if (!u || u.hash !== \"hash(\" + pass + \")\") return { status: 401, body: \"بيانات غير صحيحة\" };\n  const sid = \"s-\" + (sessions.size + 1);\n  sessions.set(sid, email);\n  return { status: 200, body: { sid } };\n}\n\nfunction me(sid) {\n  const email = sessions.get(sid);\n  return email ? { status: 200, body: { email } } : { status: 401, body: \"مش مسجل\" };\n}\n\nconsole.log(register(\"a@b.com\", \"secret123\"));\nconsole.log(login(\"a@b.com\", \"wrong\"));\nconst s = login(\"a@b.com\", \"secret123\");\nconsole.log(s, me(s.body.sid), me(\"s-999\"));",
   "tasks": [
    {
     "prompt": "أضف خروج يمسح الجلسة.",
     "hint": "sessions.delete.",
     "solution": "function logout(sid) { sessions.delete(sid); return { status: 204 }; }",
     "criteria": "الجلسة بتتشال وبعدها 401."
    },
    {
     "prompt": "أضف حد أقصى 5 محاولات دخول فاشلة.",
     "hint": "عداد لكل بريد.",
     "solution": "if ((tries.get(email) || 0) >= 5) return { status: 429, body: \"حاول بعدين\" };",
     "criteria": "المحاولة السادسة بترفض."
    }
   ],
   "checks": [
    "أفصل التسجيل عن الدخول.",
    "مفيش كلمة مرور كنص."
   ],
   "questions": [
    [
     "كلمة المرور بتتخزن؟",
     [
      "في الكوكي",
      "كـhash",
      "كنص"
     ],
     1,
     "الهاش بس."
    ],
    [
     "جلسة على السيرفر؟",
     [
      "ممنوعة",
      "سهلة الإلغاء",
      "أسرع دايمًا"
     ],
     1,
     "السيرفر بيمسحها."
    ]
   ],
   "progressKey": "backend-v1/auth-basics"
  },
  {
   "title": "تخزين كلمات المرور",
   "goal": "تستخدم hashing بطيء ومملح.",
   "outcome": "تخزين والتحقق من كلمة مرور بأمان.",
   "sections": [
    [
     "الفكرة",
     "كلمة المرور بتتحول لهاش بـbcrypt أو argon2. الدالة بطيئة بالقصد، فمحاولات التخمين بتكلف وقت. الملح (salt) بيمنع جداول التخمين الجاهزة."
    ],
    [
     "الخطأ الشائع",
     "استخدام SHA-256 السريع. ده بيخلي كسر كلمات المرور رخيص. السرعة عدو هنا، مش ميزة."
    ],
    [
     "الترقية",
     "خزّن الخوارزمية والإعدادات مع الهاش، عشان تقدر ترفع الصعوبة لاحقًا وتعيد الهاش عند أول دخول."
    ],
    [
     "شغّله على جهازك",
     "`npm i bcrypt` ثم `await bcrypt.hash(pass, 12)` و`await bcrypt.compare(pass, hash)`. المثال بيحاكي بطء الهاش والتحقق."
    ]
   ],
   "code": "function fakeHash(pass, salt) {\n  let h = 0;\n  for (const ch of salt + pass) h = (h * 31 + ch.charCodeAt(0)) % 1e9;\n  return \"scrypt$\" + salt + \"$\" + h.toString(36);\n}\n\nfunction hashPassword(pass, salt = String(Math.floor(Math.random() * 1e6))) { return fakeHash(pass, salt); }\n\nfunction verify(pass, stored) {\n  const [, salt] = stored.split(\"$\");\n  return fakeHash(pass, salt) === stored;\n}\n\nconst stored = hashPassword(\"secret123\");\nconsole.log(\"مخزن:\", stored);\nconsole.log(\"نفس الكلمة:\", verify(\"secret123\", stored));\nconsole.log(\"كلمة غلط:\", verify(\"secret124\", stored));\nconsole.log(\"نفس الكلمة بملح تاني:\", hashPassword(\"secret123\") !== stored);\nconsole.log(\"الطول:\", stored.length);",
   "tasks": [
    {
     "prompt": "أضف تحقق من قوة كلمة المرور قبل الهاش.",
     "hint": "طول + تنوع.",
     "solution": "if (pass.length < 8 || !/[0-9]/.test(pass)) throw new Error(\"كلمة ضعيفة\");",
     "criteria": "الكلمة الضعيفة بترفض."
    },
    {
     "prompt": "أضف إصدار الخوارزمية للهاش.",
     "hint": "scrypt$v1$...",
     "solution": "return \"scrypt$v1$\" + salt + \"$\" + h;",
     "criteria": "الإصدار موجود للترقية."
    }
   ],
   "checks": [
    "أستخدم bcrypt أو argon2.",
    "أستخدم ملح فريد لكل مستخدم."
   ],
   "questions": [
    [
     "SHA-256 لكلمات المرور؟",
     [
      "مثالي",
      "خطر",
      "مطلوب"
     ],
     1,
     "سريع جدًا للتخمين."
    ],
    [
     "الملح بيمنع إيه؟",
     [
      "النسخ",
      "جداول التخمين الجاهزة",
      "البطء"
     ],
     1,
     "كل هاش بيبقى مختلف."
    ]
   ],
   "progressKey": "backend-v1/password-hashing"
  },
  {
   "title": "الجلسات والكوكيز",
   "goal": "تضبط كوكي جلسة آمنة.",
   "outcome": "كوكي httpOnly مع جلسة على السيرفر.",
   "sections": [
    [
     "الفكرة",
     "الجلسة معرّف عشوائي مخزن على السيرفر، والكوكي بتحمله. الخادم بيعرف المستخدم من المعرّف، والبيانات مش في الكوكي."
    ],
    [
     "الخصائص",
     "`HttpOnly` بيمنع JavaScript من قراءتها، و`Secure` بيمنعها على HTTP، و`SameSite` بيحد من إرسالها من مواقع تانية. التلاتة مع بعض هي الحد الأدنى."
    ],
    [
     "العمر",
     "حدد مدة صلاحية، وجددها عند النشاط. جلسة بدون انتهاء خطر أمني حقيقي، ومستخدم مش هيقدر يخرج بسهولة."
    ],
    [
     "شغّله على جهازك",
     "`express-session` مع store حقيقي (Redis) للإنتاج. المثال بيحاكي الكوكي والجلسة والتحقق."
    ]
   ],
   "code": "const store = new Map();\nfunction createSession(userId) {\n  const sid = \"sid-\" + Math.random().toString(36).slice(2, 10);\n  store.set(sid, { userId, exp: Date.now() + 1000 * 60 * 30 });\n  return { \"set-cookie\": \"sid=\" + sid + \"; HttpOnly; Secure; SameSite=Lax; Path=/\" };\n}\n\nfunction readSession(cookieHeader) {\n  const m = /(?:^|; )sid=([^;]+)/.exec(cookieHeader || \"\");\n  if (!m) return { ok: false, reason: \"مفيش كوكي\" };\n  const s = store.get(m[1]);\n  if (!s) return { ok: false, reason: \"جلسة غير معروفة\" };\n  if (s.exp < Date.now()) { store.delete(m[1]); return { ok: false, reason: \"منتهية\" }; }\n  return { ok: true, userId: s.userId };\n}\n\nconst c = createSession(7);\nconsole.log(\"الكوكي:\", c[\"set-cookie\"]);\nconst sid = c[\"set-cookie\"].split(\";\")[0];\nconsole.log(readSession(sid));\nconsole.log(readSession(\"sid=nope\"));\nconsole.log(readSession(\"\"));",
   "tasks": [
    {
     "prompt": "أضف تجديد للصلاحية عند كل استخدام.",
     "hint": "تحديث exp.",
     "solution": "s.exp = Date.now() + 1000 * 60 * 30;",
     "criteria": "الجلسة النشطة بتفضل شغالة."
    },
    {
     "prompt": "امنع قراءة الكوكي من JavaScript.",
     "hint": "HttpOnly.",
     "solution": "\"; HttpOnly\"",
     "criteria": "الخاصية موجودة في الكوكي."
    }
   ],
   "checks": [
    "أستخدم HttpOnly وSecure وSameSite.",
    "أحدد مدة صلاحية."
   ],
   "questions": [
    [
     "HttpOnly بيمنع إيه؟",
     [
      "الإرسال",
      "قراءة الكوكي من JS",
      "التشفير"
     ],
     1,
     "حماية من XSS."
    ],
    [
     "SameSite بيفيد في إيه؟",
     [
      "الكاش",
      "السرعة",
      "حد CSRF"
     ],
     2,
     "بيقلل الإرسال من مواقع تانية."
    ]
   ],
   "progressKey": "backend-v1/sessions"
  },
  {
   "title": "JWT: التوكن الموقّع",
   "goal": "تبني وتتحقق من توكن.",
   "outcome": "توكن فيه حمولة وتوقيع صحيح.",
   "sections": [
    [
     "الفكرة",
     "JWT تلات أجزاء: ترويسة وحمولة وتوقيع. التوقيع بيمنع التعديل، لكن الحمولة مقروءة لأي حد. متحطش فيها أسرار."
    ],
    [
     "التحقق",
     "لازم تتحقق من التوقيع والمدة والمُصدر. توكن صالح الشكل بدون تحقق توقيع هو ثغرة كاملة، مش خطأ صغير."
    ],
    [
     "الحدود",
     "التوكن مش بيتلغي بسهولة قبل انتهاء مدته. عشان كده المدة قصيرة، ومعاه توكن تجديد. الإلغاء الفوري محتاج قائمة إلغاء أو جلسة."
    ],
    [
     "شغّله على جهازك",
     "`npm i jsonwebtoken` ثم `jwt.sign(payload, secret, { expiresIn: \"15m\" })` و`jwt.verify`. المثال بيحاكي البنية والتوقيع."
    ]
   ],
   "code": "const b64 = o => { let x = btoa(unescape(encodeURIComponent(JSON.stringify(o)))); x = x.split(\"+\").join(\"-\").split(\"/\").join(\"_\"); while (x.endsWith(\"=\")) x = x.slice(0, -1); return x; };\nconst unb64 = s => { let x = s.split(\"-\").join(\"+\").split(\"_\").join(\"/\"); while (x.length % 4) x += \"=\"; return JSON.parse(decodeURIComponent(escape(atob(x)))); };\n\nfunction sign(payload, secret) {\n  const head = b64({ alg: \"HS256\", typ: \"JWT\" });\n  const body = b64({ ...payload, iat: 0, exp: 900 });\n  const sig = \"sig(\" + head + \".\" + body + \"|\" + secret + \")\";\n  return head + \".\" + body + \".\" + sig;\n}\n\nfunction verify(token, secret) {\n  const [h, b, s] = token.split(\".\");\n  if (s !== \"sig(\" + h + \".\" + b + \"|\" + secret + \")\") return { ok: false, reason: \"توقيع غلط\" };\n  const payload = unb64(b);\n  if (payload.exp * 1000 < Date.now()) return { ok: false, reason: \"منتهي\" };\n  return { ok: true, payload };\n}\n\nconst t = sign({ sub: \"1\", role: \"admin\" }, \"s3cret\");\nconsole.log(\"التوكن:\", t.slice(0, 40) + \"...\");\nconsole.log(\"أجزاء:\", t.split(\".\").length);\nconsole.log(verify(t, \"s3cret\"));\nconsole.log(verify(t, \"wrong\"));\nconsole.log(\"الحمولة مقروءة:\", unb64(t.split(\".\")[1]));",
   "tasks": [
    {
     "prompt": "أضف تحقق من المدة.",
     "hint": "exp.",
     "solution": "if (payload.exp * 1000 < Date.now()) return { ok: false, reason: \"منتهي\" };",
     "criteria": "التوكن المنتهي بيرفض."
    },
    {
     "prompt": "اشرح ليه متحطش كلمة مرور في الحمولة.",
     "hint": "مقروءة.",
     "solution": "// الحمولة base64 مش مشفرة",
     "criteria": "السبب مذكور بوضوح."
    }
   ],
   "checks": [
    "أتحقق من التوقيع والمدة.",
    "مفيش أسرار في الحمولة."
   ],
   "questions": [
    [
     "حمولة JWT؟",
     [
      "مشفرة",
      "مقروءة",
      "سرية"
     ],
     1,
     "base64 مش تشفير."
    ],
    [
     "توكن بدون تحقق توقيع؟",
     [
      "مقبول",
      "أسرع",
      "ثغرة كاملة"
     ],
     2,
     "أي حد يزوّر."
    ]
   ],
   "progressKey": "backend-v1/jwt"
  },
  {
   "title": "توكن التجديد",
   "goal": "تطول الجلسة بدون تعريض أمني.",
   "outcome": "توكن قصير وتوكن تجديد مخزن.",
   "sections": [
    [
     "الفكرة",
     "توكن الوصول قصير (10-15 دقيقة)، وتوكن التجديد طويل ومخزن في قاعدة البيانات. عند الانتهاء، الواجهة بتطلب توكن جديد."
    ],
    [
     "التخزين",
     "توكن التجديد بيتخزن كـhash على السيرفر، وبيتلغي بالحذف. ده بيسمح بإلغاء كل جلسات المستخدم عند الحاجة."
    ],
    [
     "التدوير",
     "كل تجديد بيطلع توكن تجديد جديد ويلغي القديم. الاكتشاف المبكر للسرقة بيبقى ممكن، والتسريب بيفقد قيمته."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي التدوير. في الكود الحقيقي: جدول refresh_tokens فيه hash وexpires_at وrevoked."
    ]
   ],
   "code": "const store = new Map(); // hash → { userId, exp, used }\nconst hash = t => \"h:\" + t;\n\nfunction issue(userId) {\n  const t = \"rt-\" + Math.random().toString(36).slice(2, 8);\n  store.set(hash(t), { userId, exp: Date.now() + 86400000, used: false });\n  return t;\n}\n\nfunction refresh(t) {\n  const rec = store.get(hash(t));\n  if (!rec) return { status: 401, body: \"توكن غير معروف\" };\n  if (rec.used) { store.clear(); return { status: 401, body: \"إعادة استخدام: تم إلغاء الكل\" }; }\n  if (rec.exp < Date.now()) return { status: 401, body: \"منتهي\" };\n  rec.used = true;\n  const next = issue(rec.userId);\n  return { status: 200, body: { access: \"at-\" + next, refresh: next } };\n}\n\nconst rt = issue(1);\nconsole.log(refresh(rt).status);\nconsole.log(\"إعادة استخدام نفس التوكن:\", refresh(rt));\nconsole.log(\"بعد الإلغاء:\", refresh(issue(1)).status);",
   "tasks": [
    {
     "prompt": "أضف صلاحية توكن الوصول 15 دقيقة في الرد.",
     "hint": "expiresIn.",
     "solution": "body: { access: \"at-...\", refresh: next, expiresIn: 900 }",
     "criteria": "القيمة موجودة في الرد."
    },
    {
     "prompt": "أضف مسار خروج يلغي كل توكنات المستخدم.",
     "hint": "حذف حسب userId.",
     "solution": "[...store].filter(([, r]) => r.userId === id).forEach(([k]) => store.delete(k));",
     "criteria": "كل التوكنات بتتلغي."
    }
   ],
   "checks": [
    "أدور توكن التجديد.",
    "أخزن hash مش النص."
   ],
   "questions": [
    [
     "توكن وصول طويل؟",
     [
      "مطلوب",
      "أفضل",
      "خطر لو اتسرب"
     ],
     2,
     "المدة القصيرة بتحمي."
    ],
    [
     "توكن التجديد بيتخزن؟",
     [
      "في الكوكي بس",
      "كـhash",
      "كنص"
     ],
     1,
     "زي كلمة المرور."
    ]
   ],
   "progressKey": "backend-v1/jwt-refresh"
  },
  {
   "title": "الصلاحيات (RBAC)",
   "goal": "تتحكم مين يعمل إيه.",
   "outcome": "أدوار ومسارات محمية.",
   "sections": [
    [
     "الفكرة",
     "المصادقة بتقول مين أنت، والصلاحيات بتقول إيه المسموح. RBAC بيعطي كل مستخدم دور، وكل دور له صلاحيات على موارد."
    ],
    [
     "الملكية",
     "دور admin مش بديل عن فحص الملكية. المستخدم العادي لازم يشوف بياناته فقط، والفحص ده بيبقى في الاستعلام نفسه."
    ],
    [
     "الشكل",
     "جدول roles وuser_roles أو عمود role بسيط. البساطة كافية لحد ما تحتاج صلاحيات مركبة، ساعتها تنتقل لجداول."
    ],
    [
     "شغّله على جهازك",
     "middleware بـ`allow(\"admin\")` بعد المصادقة. المثال بيحاكي الفحص والملكية."
    ]
   ],
   "code": "const roles = { admin: [\"read\", \"write\", \"delete\"], editor: [\"read\", \"write\"], viewer: [\"read\"] };\nconst tasks = [{ id: 1, ownerId: 1 }, { id: 2, ownerId: 2 }];\n\nfunction can(user, action, task) {\n  if (!roles[user.role]?.includes(action)) return { ok: false, status: 403, why: \"الدور مش مسموح\" };\n  if (action !== \"read\" && task && task.ownerId !== user.id && user.role !== \"admin\") return { ok: false, status: 403, why: \"مش مالك\" };\n  return { ok: true };\n}\n\nconst admin = { id: 9, role: \"admin\" };\nconst editor = { id: 1, role: \"editor\" };\nconst viewer = { id: 2, role: \"viewer\" };\n\nconsole.log(can(admin, \"delete\", tasks[1]));\nconsole.log(can(editor, \"write\", tasks[0]));\nconsole.log(can(editor, \"write\", tasks[1]));\nconsole.log(can(viewer, \"write\", tasks[1]));\nconsole.log(can(viewer, \"read\", tasks[1]));",
   "tasks": [
    {
     "prompt": "أضف دور manager يقرا ويكتب ويحذف مهامه فقط.",
     "hint": "دور جديد في الخريطة.",
     "solution": "manager: [\"read\", \"write\", \"delete\"]",
     "criteria": "الدور بيشتغل مع فحص الملكية."
    },
    {
     "prompt": "ارفض أي فعل مش في الخريطة.",
     "hint": "includes.",
     "solution": "if (!roles[user.role]?.includes(action)) return { ok: false, status: 403 };",
     "criteria": "الفعل المجهول بيرفض."
    }
   ],
   "checks": [
    "أفحص الدور والملكية.",
    "أفحص الملكية في الاستعلام."
   ],
   "questions": [
    [
     "admin محتاج فحص ملكية؟",
     [
      "مش مهم",
      "لأ غالبًا",
      "أيوه دايمًا"
     ],
     1,
     "الدور بيكفي في الحالة دي."
    ],
    [
     "فحص الملكية في الكود بعد الجلب؟",
     [
      "أسرع",
      "الأفضل في الاستعلام",
      "أأمن"
     ],
     1,
     "بيقلل تسريب البيانات."
    ]
   ],
   "progressKey": "backend-v1/rbac"
  },
  {
   "title": "رفع الملفات",
   "goal": "تستقبل ملف بأمان.",
   "outcome": "رفع محدود النوع والحجم مع اسم آمن.",
   "sections": [
    [
     "الفكرة",
     "الملف بيوصل كجزء من multipart. مكتبة multer بتفككه وبتديك حجم ونوع واسم. لازم تحدد الحدود بنفسك، لأن الافتراضي مش آمن."
    ],
    [
     "التحقق",
     "افحص النوع والحجم والامتداد، وخزّن باسم عشوائي مش اسم المستخدم. اسم المستخدم ممكن يحتوي مسار أو امتداد تنفيذي."
    ],
    [
     "التخزين",
     "القرص المحلي للتطوير، والتخزين السحابي للإنتاج. متخدمش الملفات من نفس مكان الكود بدون تحكم، وحدد من يقدر يقراها."
    ],
    [
     "شغّله على جهازك",
     "`npm i multer` ثم `multer({ limits: { fileSize: 2e6 } })`. المثال بيحاكي الفحص والتسمية."
    ]
   ],
   "code": "const allowed = new Set([\"image/png\", \"image/jpeg\", \"application/pdf\"]);\n\nfunction accept(file) {\n  const errors = [];\n  if (!allowed.has(file.mime)) errors.push(\"نوع غير مسموح\");\n  if (file.size > 2_000_000) errors.push(\"الحجم أكبر من 2 ميجا\");\n  if (/[\\\\/]/.test(file.name)) errors.push(\"اسم فيه مسار\");\n  if (errors.length) return { status: 400, errors };\n  const ext = file.mime === \"image/png\" ? \"png\" : file.mime === \"image/jpeg\" ? \"jpg\" : \"pdf\";\n  const name = \"u1-\" + Math.random().toString(36).slice(2, 10) + \".\" + ext;\n  return { status: 201, stored: name, url: \"/files/\" + name };\n}\n\nconsole.log(accept({ name: \"photo.png\", mime: \"image/png\", size: 120_000 }));\nconsole.log(accept({ name: \"shell.sh\", mime: \"text/x-sh\", size: 100 }));\nconsole.log(accept({ name: \"../../etc/passwd\", mime: \"application/pdf\", size: 100 }));\nconsole.log(accept({ name: \"big.pdf\", mime: \"application/pdf\", size: 5_000_000 }));",
   "tasks": [
    {
     "prompt": "اسمح بصيغة svg أو ارفضها مع السبب.",
     "hint": "SVG بيقبل سكربت.",
     "solution": "// SVG بيقبل <script>، فرفضه أأمن لو الملفات بتتعرض مباشرة",
     "criteria": "القرار مذكور بسببه."
    },
    {
     "prompt": "أضف حد أقصى لعدد الملفات في الطلب.",
     "hint": "length.",
     "solution": "if (files.length > 3) return { status: 400, errors: [\"3 ملفات كحد أقصى\"] };",
     "criteria": "الطلب الزايد بيرفض."
    }
   ],
   "checks": [
    "أحدد النوع والحجم.",
    "أخزن باسم عشوائي."
   ],
   "questions": [
    [
     "اسم ملف من المستخدم للتخزين؟",
     [
      "مقبول",
      "خطر مسار",
      "أسرع"
     ],
     1,
     "لازم اسم مولّد."
    ],
    [
     "SVG كملف مرفوع؟",
     [
      "خطر سكربت",
      "مطلوب",
      "آمن"
     ],
     0,
     "بيتحتوي محتوى نشط."
    ]
   ],
   "progressKey": "backend-v1/file-upload"
  },
  {
   "title": "اللوغات والمراقبة",
   "goal": "تسجل ما يكفي للتشخيص.",
   "outcome": "لوج منظم بمعرّف طلب ومدة.",
   "sections": [
    [
     "الفكرة",
     "اللوج المنظم JSON فيه وقت ومستوى ومعرّف طلب ومسار وحالة ومدة. ده اللي بيتقرا آليًا وبيتصفى بسهولة."
    ],
    [
     "معرّف الطلب",
     "كل طلب بياخد معرّف، وكل اللوجات بتاعته بتحمله. بدون كده، تتبع طلب واحد وسط آلاف بيبقى تخمين."
    ],
    [
     "المستويات",
     "info للأحداث العادية، warn لشيء غريب، error للفشل. كل حاجة error معناها مفيش إشارة حقيقية."
    ],
    [
     "شغّله على جهازك",
     "`npm i pino` ثم middleware بيولد معرّف ويسجل. المثال بيحاكي اللوج المنظم."
    ]
   ],
   "code": "const logs = [];\nfunction reqId() { return Math.random().toString(36).slice(2, 8); }\n\nfunction logger(level, msg, extra = {}) {\n  const rec = { t: \"2026-12-06T14:00:00Z\", level, msg, ...extra };\n  logs.push(rec);\n  console.log(JSON.stringify(rec));\n}\n\nfunction handle(method, url) {\n  const id = reqId();\n  const t0 = Date.now();\n  const status = url === \"/tasks\" ? 200 : 404;\n  logger(\"info\", \"request\", { id, method, url, status, ms: Date.now() - t0 });\n  if (status === 404) logger(\"warn\", \"not_found\", { id, url });\n  return status;\n}\n\nhandle(\"GET\", \"/tasks\");\nhandle(\"GET\", \"/nope\");\nconsole.log(\"عدد اللوجات:\", logs.length);\nconsole.log(\"كلها فيها id؟\", logs.every(l => l.id));",
   "tasks": [
    {
     "prompt": "أضف تسجيل للمستخدم في اللوج.",
     "hint": "userId في extra.",
     "solution": "logger(\"info\", \"request\", { id, userId: 7 });",
     "criteria": "الحقل ظاهر في كل سطر."
    },
    {
     "prompt": "اسجل الخطأ مع الحالة 500.",
     "hint": "level error.",
     "solution": "logger(\"error\", \"unhandled\", { id, err: \"TypeError\" });",
     "criteria": "المستوى error بيتسجل."
    }
   ],
   "checks": [
    "أستخدم لوج منظم.",
    "أحمل معرّف طلب في كل سطر."
   ],
   "questions": [
    [
     "كل حاجة مستوى error؟",
     [
      "مفيد",
      "بيلغي الإشارة",
      "مطلوب"
     ],
     1,
     "لازم تفريق."
    ],
    [
     "معرّف الطلب بيفيد في إيه؟",
     [
      "التشفير",
      "الكاش",
      "تتبع طلب واحد"
     ],
     2,
     "بيربط اللوجات."
    ]
   ],
   "progressKey": "backend-v1/logging"
  },
  {
   "title": "حد المحاولات والحماية",
   "goal": "تحمي المسارات الحساسة.",
   "outcome": "حد محاولات ونافذة زمنية.",
   "sections": [
    [
     "الفكرة",
     "حد المحاولات بيمنع التخمين والتخريب. كل مفتاح (IP أو مستخدم) له عدّاد في نافذة زمنية، ولما يتعدى بيرجع 429."
    ],
    [
     "النافذة",
     "نافذة متحركة أدق، ونافذة ثابتة أبسط. للدخول: 5-10 محاولات في 15 دقيقة كافية، وممكن تزيد المدة عند التكرار."
    ],
    [
     "الموقع",
     "الحماية في السيرفر مش في الواجهة. أي حد يقدر يبعت طلبات مباشرة بدون المتصفح. ده الفرق بين شكل الحماية والحماية."
    ],
    [
     "شغّله على جهازك",
     "`npm i express-rate-limit` ثم `rateLimit({ windowMs: 15*60*1000, max: 10 })`. المثال بيحاكي النافذة."
    ]
   ],
   "code": "const buckets = new Map();\nfunction limit(key, max = 3, windowMs = 60_000) {\n  const now = Date.now();\n  const b = buckets.get(key) || { count: 0, reset: now + windowMs };\n  if (now > b.reset) { b.count = 0; b.reset = now + windowMs; }\n  b.count++;\n  buckets.set(key, b);\n  const ok = b.count <= max;\n  return { ok, status: ok ? 200 : 429, remaining: Math.max(0, max - b.count), retryAfter: Math.ceil((b.reset - now) / 1000) };\n}\n\nconsole.log(limit(\"ip:1.2.3.4\"));\nconsole.log(limit(\"ip:1.2.3.4\"));\nconsole.log(limit(\"ip:1.2.3.4\"));\nconsole.log(limit(\"ip:1.2.3.4\"));\nconsole.log(\"مفتاح تاني مستقل:\", limit(\"ip:5.6.7.8\").status);",
   "tasks": [
    {
     "prompt": "أضف مفتاح مركب من IP والبريد.",
     "hint": "دمج نصي.",
     "solution": "limit(\"login:\" + ip + \":\" + email);",
     "criteria": "المحاولات بتتحسب لكل بريد."
    },
    {
     "prompt": "أرجع ترويسة retry-after.",
     "hint": "في الرد.",
     "solution": "res.headers = { \"retry-after\": r.retryAfter };",
     "criteria": "القيمة ظاهرة في الرد."
    }
   ],
   "checks": [
    "أحمي المسارات الحساسة في السيرفر.",
    "أستخدم نافذة واضحة."
   ],
   "questions": [
    [
     "429 معناها؟",
     [
      "خطأ سيرفر",
      "محاولات كتير",
      "غير موجود"
     ],
     1,
     "حد المحاولات."
    ],
    [
     "الحماية في الواجهة؟",
     [
      "كافية",
      "مش كافية",
      "أفضل"
     ],
     1,
     "الطلبات بتتبعت مباشرة."
    ]
   ],
   "progressKey": "backend-v1/rate-limit"
  },
  {
   "title": "CORS والأمان العام",
   "goal": "تضبط الوصول بين النطاقات.",
   "outcome": "قائمة نطاقات مسموحة وترويسات أمان.",
   "sections": [
    [
     "الفكرة",
     "CORS سياسة المتصفح: من يقدر يقرا ردود السيرفر من نطاق تاني. الإعداد الصح قائمة نطاقات محددة، مش نجمة على كل حاجة."
    ],
    [
     "الترويسات",
     "`helmet` بيضيف ترويسات حماية معقولة. معاها تحديد حجم الجسم وتعطيل التقارير التفصيلية في الإنتاج."
    ],
    [
     "الفخ",
     "`Access-Control-Allow-Origin: *` مع الكوكيز ممنوع، والاعتماد عليه في تطبيق فيه مصادقة بيبقى خطأ. حدد النطاقات بالقصد."
    ],
    [
     "شغّله على جهازك",
     "`npm i cors helmet` ثم `app.use(cors({ origin: [\"https://app.example\"], credentials: true }))`. المثال بيحاكي القرار."
    ]
   ],
   "code": "const allowed = new Set([\"https://app.example\", \"https://admin.example\"]);\n\nfunction cors(origin, withCredentials) {\n  if (!origin) return { headers: {} };\n  if (!allowed.has(origin)) return { status: 403, body: \"نطاق غير مسموح\" };\n  return { headers: {\n    \"access-control-allow-origin\": origin,\n    \"access-control-allow-credentials\": String(!!withCredentials),\n    \"access-control-allow-methods\": \"GET,POST,PATCH,DELETE\",\n    vary: \"Origin\"\n  } };\n}\n\nconsole.log(cors(\"https://app.example\", true));\nconsole.log(cors(\"https://evil.example\", true));\nconsole.log(\"بدون Origin:\", cors(undefined, false));\nconsole.log(\"ترويسات helmet:\", [\"x-content-type-options\", \"x-frame-options\", \"referrer-policy\"].join(\", \"));",
   "tasks": [
    {
     "prompt": "أضف نطاق تطوير محلي للقائمة.",
     "hint": "http://localhost:5173.",
     "solution": "allowed.add(\"http://localhost:5173\");",
     "criteria": "النطاق المحلي بيشتغل."
    },
    {
     "prompt": "ارفض credentials مع نجمة.",
     "hint": "شرط.",
     "solution": "if (origin === \"*\" && withCredentials) return { status: 500, body: \"إعداد غير صالح\" };",
     "criteria": "الإعداد الغلط بيكشف."
    }
   ],
   "checks": [
    "أحدد نطاقات صريحة.",
    "أستخدم helmet."
   ],
   "questions": [
    [
     "نجمة مع كوكيز؟",
     [
      "ممنوعة",
      "مطلوبة",
      "أسرع"
     ],
     0,
     "المتصفح بيرفضها."
    ],
    [
     "CORS بيحمي مين؟",
     [
      "المستخدم في المتصفح",
      "السيرفر من الطلبات",
      "قاعدة البيانات"
     ],
     0,
     "سياسة متصفح."
    ]
   ],
   "progressKey": "backend-v1/cors-security"
  },
  {
   "title": "حقن SQL والحماية",
   "goal": "تمنع حقن SQL بشكل عملي.",
   "outcome": "استعلام آمن مع مقارنة بالخطأ.",
   "sections": [
    [
     "الفكرة",
     "الحقن بيحصل لما نص المستخدم يتدمج في الاستعلام. القاعدة: كل قيمة معامل مربوط، وكل اسم جدول أو عمود من قائمة مسموحة في الكود."
    ],
    [
     "الأمثلة",
     "`WHERE id = $1` آمن. `WHERE id = ` + input خطر. الترتيب والأعمدة مش بتتقبل كمعاملات، فبتتحل بقائمة مسموحة."
    ],
    [
     "الطبقات",
     "التحقق من المدخلات والاستعلامات المربوطة وقيود القاعدة، تلات طبقات. أي واحدة لوحدها مش كافية."
    ],
    [
     "شغّله على جهازك",
     "جرب إدخال `' OR 1=1 --` في حقل واتأكد إن الاستعلام المربوط بيرجّع صفر صفوف. المثال بيوضح الفرق."
    ]
   ],
   "code": "const users = [{ id: 1, email: \"a@b.com\" }, { id: 2, email: \"c@d.com\" }];\n\nfunction unsafe(input) {\n  const sql = \"SELECT * FROM users WHERE email = '\" + input + \"'\";\n  // محاكاة نتيجة الاستعلام الملغوم: OR 1=1 بترجع الكل\n  const injected = input.includes(\"OR 1=1\");\n  return { sql, rows: injected ? users : users.filter(u => u.email === input) };\n}\n\nfunction safe(input) {\n  const sql = \"SELECT * FROM users WHERE email = $1\";\n  return { sql, rows: users.filter(u => u.email === input) };\n}\n\nconst attack = \"' OR 1=1 --\";\nconsole.log(\"خطر:\", unsafe(attack).sql.slice(0, 60), \"| صفوف:\", unsafe(attack).rows.length);\nconsole.log(\"آمن:\", safe(attack).sql, \"| صفوف:\", safe(attack).rows.length);\nconsole.log(\"استعلام عادي آمن:\", safe(\"a@b.com\").rows.length);",
   "tasks": [
    {
     "prompt": "أضف قائمة مسموحة لأعمدة الترتيب.",
     "hint": "includes.",
     "solution": "const sort = [\"created_at\",\"title\"].includes(input) ? input : \"created_at\";",
     "criteria": "أي عمود تاني بيتجاهل."
    },
    {
     "prompt": "اشرح ليه LIKE محتاج معامل مربوط كمان.",
     "hint": "النمط نص.",
     "solution": "// pool.query(\"... WHERE title ILIKE $1\", [\"%\" + q + \"%\"])",
     "criteria": "النمط بيتبني كقيمة مش كود."
    }
   ],
   "checks": [
    "أستخدم معاملات مربوطة دايمًا.",
    "أستخدم قائمة مسموحة للأعمدة."
   ],
   "questions": [
    [
     "اسم عمود كمعامل مربوط؟",
     [
      "أسرع",
      "ممكن",
      "مش ممكن، قائمة مسموحة"
     ],
     2,
     "المعاملات للقيم فقط."
    ],
    [
     "التحقق من المدخلات يكفي؟",
     [
      "بديل كامل",
      "أيوه",
      "لأ، لازم ربط"
     ],
     2,
     "طبقات مع بعض."
    ]
   ],
   "progressKey": "backend-v1/injection"
  },
  {
   "title": "اختبار الـAPI",
   "goal": "تختبر المسارات آليًا.",
   "outcome": "اختبارات للمسار الناجح والفاشل.",
   "sections": [
    [
     "الفكرة",
     "اختبار الـAPI بيبعت طلب لسيرفر تجريبي ويتحقق من الحالة والجسم. يغطي المسار الناجح والفشل والصلاحيات."
    ],
    [
     "القاعدة",
     "قاعدة بيانات اختبار منفصلة، وتنظيف قبل كل اختبار. الاختبارات اللي بتعتمد على بيانات قديمة بتبقى هشة."
    ],
    [
     "الأدوات",
     "supertest مع node:test أو vitest. المهم إن الأمر واحد يشغل كل الاختبارات، وإن الفشل واضح."
    ],
    [
     "شغّله على جهازك",
     "`npm i -D supertest` ثم `request(app).post(\"/tasks\").send({...}).expect(201)`. المثال بيحاكي التحقق."
    ]
   ],
   "code": "function app(req) {\n  if (req.method === \"POST\" && req.url === \"/tasks\") {\n    if (!req.body?.title) return { status: 400, body: { error: \"title مطلوب\" } };\n    return { status: 201, body: { id: 1, title: req.body.title } };\n  }\n  if (req.method === \"GET\" && req.url === \"/tasks\") return { status: 200, body: [] };\n  return { status: 404, body: { error: \"not found\" } };\n}\n\nlet pass = 0, fail = 0;\nfunction test(name, fn) {\n  try { fn(); pass++; console.log(\"✓ \" + name); }\n  catch (e) { fail++; console.log(\"✗ \" + name + \" → \" + e.message); }\n}\nfunction expect(actual) {\n  return { toBe(v) { if (actual !== v) throw new Error(\"متوقع \" + v + \" وجاء \" + actual); } };\n}\n\ntest(\"إنشاء مهمة\", () => expect(app({ method: \"POST\", url: \"/tasks\", body: { title: \"أ\" } }).status).toBe(201));\ntest(\"رفض بدون عنوان\", () => expect(app({ method: \"POST\", url: \"/tasks\", body: {} }).status).toBe(400));\ntest(\"قائمة فاضية\", () => expect(app({ method: \"GET\", url: \"/tasks\" }).body.length).toBe(0));\ntest(\"مسار مجهول\", () => expect(app({ method: \"GET\", url: \"/x\" }).status).toBe(404));\n\nconsole.log(\"نجح:\", pass, \"| فشل:\", fail);",
   "tasks": [
    {
     "prompt": "أضف اختبار لمسار محمي بدون توكن.",
     "hint": "توقع 401.",
     "solution": "test(\"بدون توكن\", () => expect(app({ method: \"DELETE\", url: \"/tasks/1\" }).status).toBe(401));",
     "criteria": "الاختبار بيفشل لو الحماية اختفت."
    },
    {
     "prompt": "أضف اختبار لحالة 404 لمورد مش موجود.",
     "hint": "id غير موجود.",
     "solution": "test(\"مورد مش موجود\", () => expect(app({ method: \"GET\", url: \"/tasks/99\" }).status).toBe(404));",
     "criteria": "الاختبار بيغطي الحالة."
    }
   ],
   "checks": [
    "أختبر النجاح والفشل.",
    "أستخدم قاعدة اختبار منفصلة."
   ],
   "questions": [
    [
     "اختبار بيعتمد على بيانات قديمة؟",
     [
      "سريع",
      "أفضل",
      "هش"
     ],
     2,
     "لازم تنظيف."
    ],
    [
     "اختبار الصلاحيات؟",
     [
      "ضروري",
      "زيادة",
      "ممنوع"
     ],
     0,
     "أهم ثغرة محتملة."
    ]
   ],
   "progressKey": "backend-v1/testing"
  },
  {
   "title": "الترحيلات (migrations)",
   "goal": "تطور شكل القاعدة بأمان.",
   "outcome": "ملفات ترحيل مرتبة قابلة للتطبيق.",
   "sections": [
    [
     "الفكرة",
     "كل تغيير في الجداول بيتكتب في ملف مرقّم: 001_create_tasks.sql وهكذا. التطبيق بيشغل الملفات الجديدة بالترتيب ويسجل المنفذ."
    ],
    [
     "التراجع",
     "كل ترحيل له تراجع (down) لما يكون ممكن. الحذف المباشر للعمود في الإنتاج خطير، والأفضل: إضافة عمود، تعبئة، ثم حذف لاحقًا."
    ],
    [
     "البيئات",
     "نفس الملفات بتتطبق على التطوير والاختبار والإنتاج. أي تعديل يدوي على القاعدة بيخلق فرق مش موثق."
    ],
    [
     "شغّله على جهازك",
     "جدول migrations فيه الاسم والوقت، وسكربت بيقرا المجلد بالترتيب. المثال بيحاكي التطبيق."
    ]
   ],
   "code": "const files = [\"001_create_tasks.sql\", \"002_add_priority.sql\", \"003_index_user.sql\"];\nconst applied = [\"001_create_tasks.sql\"];\n\nfunction migrate(appliedList, all) {\n  const pending = all.filter(f => !appliedList.includes(f));\n  const log = [];\n  for (const f of pending) {\n    log.push({ file: f, at: \"2026-12-06T14:00:00Z\", status: \"applied\" });\n    appliedList.push(f);\n  }\n  return log;\n}\n\nconsole.log(\"معلّق:\", files.filter(f => !applied.includes(f)));\nconsole.log(\"تطبيق:\", migrate(applied, files));\nconsole.log(\"بعد التطبيق:\", applied.length, \"| معلّق:\", files.length - applied.length);\nconsole.log(\"إعادة التشغيل:\", migrate(applied, files).length, \"ترحيل جديد\");",
   "tasks": [
    {
     "prompt": "أضف ترحيل جديد لإضافة عمود notes.",
     "hint": "رقم التالي.",
     "solution": "files.push(\"004_add_notes.sql\");",
     "criteria": "الملف بيتطبق مرة واحدة."
    },
    {
     "prompt": "امنع تطبيق ترحيل مرتين.",
     "hint": "الفحص موجود.",
     "solution": "if (appliedList.includes(f)) continue;",
     "criteria": "التشغيل التاني بيطبق صفر."
    }
   ],
   "checks": [
    "أكتب ترحيل لكل تغيير.",
    "أخطط للحذف على مراحل."
   ],
   "questions": [
    [
     "تعديل يدوي على الإنتاج؟",
     [
      "بيخلق فرق غير موثق",
      "أسرع",
      "مقبول"
     ],
     0,
     "لازم من ملف."
    ],
    [
     "حذف عمود مباشرة؟",
     [
      "مطلوب",
      "خطر على البيانات",
      "آمن"
     ],
     1,
     "المراحل أأمن."
    ]
   ],
   "progressKey": "backend-v1/migrations"
  },
  {
   "title": "المشروع: التخطيط",
   "goal": "تحدد نطاق الـAPI قبل الكود.",
   "outcome": "خريطة موارد ومسارات وأدوار.",
   "sections": [
    [
     "النطاق",
     "API مهام فيه مستخدمين ومشاريع ومهام، مع مصادقة وتقسيم صفحات ورفع مرفق واحد. النطاق المحدود ده بيسمح بتسليم كامل في وقت معقول."
    ],
    [
     "الموارد",
     "users وprojects وtasks. كل مورد له مسارات REST، والعلاقات بتبان في المسار المتداخل. الخريطة بتتكتب قبل أول سطر كود."
    ],
    [
     "الأدوار",
     "admin وuser. المستخدم بيشوف بياناته فقط، والأدمن بيشوف الكل. القاعدة دي بتتكتب مرة وبتتطبق في middleware."
    ],
    [
     "شغّله على جهازك",
     "المثال بيطبع خريطة الـAPI. حطها في README المشروع قبل ما تبدأ، وهتستخدمها كقائمة تسليم."
    ]
   ],
   "code": "const api = [\n  [\"POST\", \"/auth/register\", \"إنشاء حساب\", \"عام\"],\n  [\"POST\", \"/auth/login\", \"دخول وتوكن\", \"عام\"],\n  [\"POST\", \"/auth/refresh\", \"توكن جديد\", \"عام\"],\n  [\"GET\", \"/me\", \"بياناتي\", \"مستخدم\"],\n  [\"GET\", \"/projects\", \"مشاريعي\", \"مستخدم\"],\n  [\"POST\", \"/projects\", \"مشروع جديد\", \"مستخدم\"],\n  [\"GET\", \"/projects/:id/tasks\", \"مهام مشروع\", \"مالك\"],\n  [\"POST\", \"/projects/:id/tasks\", \"مهمة جديدة\", \"مالك\"],\n  [\"PATCH\", \"/tasks/:id\", \"تعديل مهمة\", \"مالك\"],\n  [\"DELETE\", \"/tasks/:id\", \"حذف مهمة\", \"مالك\"],\n  [\"POST\", \"/tasks/:id/attachment\", \"رفع مرفق\", \"مالك\"],\n  [\"GET\", \"/admin/users\", \"كل المستخدمين\", \"أدمن\"]\n];\n\napi.forEach(([m, p, d, who]) => console.log(m.padEnd(6), p.padEnd(28), d.padEnd(16), who));\nconsole.log(\"عدد المسارات:\", api.length);\nconsole.log(\"مسارات محمية:\", api.filter(r => r[3] !== \"عام\").length);",
   "tasks": [
    {
     "prompt": "أضف مسار بحث في المهام.",
     "hint": "استعلام على /tasks.",
     "solution": "[\"GET\", \"/tasks?q=\", \"بحث\", \"مستخدم\"]",
     "criteria": "المسار موجود في الخريطة."
    },
    {
     "prompt": "أضف مسار أرشفة مشروع.",
     "hint": "فعل فرعي.",
     "solution": "[\"POST\", \"/projects/:id/archive\", \"أرشفة\", \"مالك\"]",
     "criteria": "المسار منطقي."
    }
   ],
   "checks": [
    "أكتب الخريطة قبل الكود.",
    "أحدد الدور لكل مسار."
   ],
   "questions": [
    [
     "نطاق مفتوح في البداية؟",
     [
      "بيأخر التسليم",
      "مطلوب",
      "أفضل"
     ],
     0,
     "النطاق المحدود بيسلم."
    ],
    [
     "الدور لكل مسار؟",
     [
      "ضروري",
      "تفصيلة",
      "مؤجل"
     ],
     0,
     "بيتحول لاختبار."
    ]
   ],
   "progressKey": "backend-v1/project-plan"
  },
  {
   "title": "المشروع: قاعدة البيانات",
   "goal": "تصمم الجداول والعلاقات.",
   "outcome": "مخطط جداول كامل بقيود.",
   "sections": [
    [
     "الجداول",
     "users وprojects وtasks وattachments. كل جدول فيه id وcreated_at، والمفاتيح الأجنبية بتربط العلاقات."
    ],
    [
     "القيود",
     "البريد فريد، والعنوان غير فارغ، وحالة المهمة منطقية، والمرفق مرتبط بمهمة. القيود دي بتوفر تحقق في الكود بعدين."
    ],
    [
     "الفهارس",
     "فهرس على tasks(project_id) وtasks(created_at) وusers(email). الفهارس دي بتخدم أكثر استعلامات متوقعة في المشروع."
    ],
    [
     "شغّله على جهازك",
     "اكتب المخطط في 001_init.sql وشغله بـpsql. المثال بيطبع المخطط ويتحقق من العلاقات."
    ]
   ],
   "code": "const schema = {\n  users: { columns: [\"id serial pk\", \"email text unique not null\", \"pass_hash text not null\", \"role text default 'user'\", \"created_at timestamptz\"] },\n  projects: { columns: [\"id serial pk\", \"name text not null\", \"owner_id int ref users\", \"created_at timestamptz\"] },\n  tasks: { columns: [\"id serial pk\", \"title text not null\", \"done boolean default false\", \"project_id int ref projects\", \"created_at timestamptz\"] },\n  attachments: { columns: [\"id serial pk\", \"task_id int ref tasks\", \"path text not null\", \"mime text not null\", \"bytes int not null\"] }\n};\n\nObject.entries(schema).forEach(([t, def]) => console.log(t, \"→\", def.columns.length, \"عمود\"));\n\nconst fks = Object.values(schema).flatMap(d => d.columns.filter(c => c.includes(\"ref\")));\nconsole.log(\"المفاتيح الأجنبية:\", fks);\nconsole.log(\"جداول:\", Object.keys(schema).length);\nconsole.log(\"SQL: CREATE INDEX idx_tasks_project ON tasks (project_id, created_at DESC);\");",
   "tasks": [
    {
     "prompt": "أضف عمود priority بقيد.",
     "hint": "check.",
     "solution": "\"priority int not null default 1 check (priority between 1 and 3)\"",
     "criteria": "القيد مذكور مع العمود."
    },
    {
     "prompt": "أضف جدول وسوم وعلاقة كثير لكثير.",
     "hint": "task_tags.",
     "solution": "task_tags: { columns: [\"task_id int ref tasks\", \"tag text not null\"] }",
     "criteria": "العلاقة موجودة."
    }
   ],
   "checks": [
    "أكتب المخطط قبل الكود.",
    "أضع الفهارس المتوقعة."
   ],
   "questions": [
    [
     "الفهرس على عمود الربط؟",
     [
      "ممنوع",
      "ضروري عمليًا",
      "زيادة"
     ],
     1,
     "أكثر استعلام في المشروع."
    ],
    [
     "القيود في الكود بس؟",
     [
      "لأ، القاعدة كمان",
      "أفضل",
      "أيوه"
     ],
     0,
     "القاعدة آخر خط دفاع."
    ]
   ],
   "progressKey": "backend-v1/project-db"
  },
  {
   "title": "المشروع: المسارات",
   "goal": "تنظم الراوتر لكل مورد.",
   "outcome": "راوتر مشاريع ومهام موصول.",
   "sections": [
    [
     "الملفات",
     "routes/projects.js وroutes/tasks.js، وكل ملف بيستخدم pool. التركيب في app.js بـapp.use، فالملف الرئيسي بيفضل قصير."
    ],
    [
     "الملكية",
     "كل استعلام بيشمل owner_id أو انتماء المشروع للمستخدم. الفحص في الاستعلام نفسه، مش بعد الجلب، عشان مفيش بيانات بتتقرا بدون إذن."
    ],
    [
     "الرد",
     "الشكل الموحد: `{ data }` للنجاح و`{ error }` للفشل. الثبات ده بيبسط الواجهة ويقلل الأخطاء."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي راوتر بـpool. نفس الشكل في Express بـexpress.Router."
    ]
   ],
   "code": "const tasks = [{ id: 1, title: \"أ\", project_id: 3, owner_id: 1 }, { id: 2, title: \"ب\", project_id: 3, owner_id: 2 }];\n\nfunction listTasks({ userId, projectId, page = 1, limit = 10 }) {\n  const rows = tasks.filter(t => t.project_id === projectId && t.owner_id === userId);\n  const start = (page - 1) * limit;\n  return { status: 200, body: { data: rows.slice(start, start + limit), meta: { total: rows.length, page } } };\n}\n\nconsole.log(listTasks({ userId: 1, projectId: 3 }));\nconsole.log(listTasks({ userId: 2, projectId: 3 }));\nconsole.log(listTasks({ userId: 1, projectId: 9 }));\nconsole.log(\"SQL: SELECT * FROM tasks WHERE project_id=$1 AND owner_id=$2 LIMIT $3 OFFSET $4;\");",
   "tasks": [
    {
     "prompt": "أضف مسار قراءة مهمة واحدة بفحص الملكية.",
     "hint": "find مع owner_id.",
     "solution": "const t = tasks.find(x => x.id === id && x.owner_id === userId);",
     "criteria": "مهمة مستخدم تاني بترجع 404."
    },
    {
     "prompt": "أضف شكل موحد للأخطاء.",
     "hint": "{ error: {...} }.",
     "solution": "return { status: 404, body: { error: { code: \"not_found\", message: \"غير موجودة\" } } };",
     "criteria": "الشكل موحد في كل رد."
    }
   ],
   "checks": [
    "أقسم الراوتر لكل مورد.",
    "أفحص الملكية في الاستعلام."
   ],
   "questions": [
    [
     "فحص الملكية بعد الجلب؟",
     [
      "أقل أمانًا",
      "أسرع",
      "أفضل"
     ],
     0,
     "الاستعلام الأنسب."
    ],
    [
     "شكل رد موحد؟",
     [
      "يبسط الواجهة",
      "ممنوع",
      "يزيد الحجم"
     ],
     0,
     "الثبات بيقلل الأخطاء."
    ]
   ],
   "progressKey": "backend-v1/project-routes"
  },
  {
   "title": "المشروع: المصادقة",
   "goal": "توصّل التسجيل والدخول والحماية.",
   "outcome": "توكن ومستخدم في req.user.",
   "sections": [
    [
     "التدفق",
     "تسجيل بهاش، دخول بيطلع توكن وصول قصير وتوكن تجديد، وmiddleware بيقرا التوكن ويحط المستخدم في req.user."
    ],
    [
     "التخزين",
     "توكن التجديد في قاعدة البيانات كـhash. الصلاحية والمستخدم المرتبط لازم يكونوا مفهرسين للتنظيف الدوري."
    ],
    [
     "الحماية",
     "كل المسارات ما عدا التسجيل والدخول والتجديد بتحتاج توكن. النسخ الاحتياطي من القاعدة ما بيحتويش توكنات نصية."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي التسجيل والدخول والمسار المحمي في وحدة واحدة."
    ]
   ],
   "code": "const db = { users: [], refresh: [] };\nconst hash = p => \"h:\" + p.split(\"\").reverse().join(\"\");\n\nfunction register(email, pass) {\n  if (db.users.some(u => u.email === email)) return { status: 409 };\n  const u = { id: db.users.length + 1, email, hash: hash(pass) };\n  db.users.push(u);\n  return { status: 201, body: { id: u.id, email } };\n}\n\nfunction login(email, pass) {\n  const u = db.users.find(x => x.email === email && x.hash === hash(pass));\n  if (!u) return { status: 401 };\n  const rt = \"rt\" + db.refresh.length;\n  db.refresh.push({ rt, userId: u.id });\n  return { status: 200, body: { access: \"at\" + u.id, refresh: rt } };\n}\n\nfunction auth(header) {\n  const m = /^Bearer at(\\d+)$/.exec(header || \"\");\n  const u = m && db.users.find(x => x.id === Number(m[1]));\n  return u ? { status: 200, body: { user: u.email } } : { status: 401 };\n}\n\nconsole.log(register(\"a@b.com\", \"secret123\"));\nconsole.log(login(\"a@b.com\", \"wrong\"));\nconst l = login(\"a@b.com\", \"secret123\");\nconsole.log(auth(\"Bearer \" + l.body.access), auth(\"Bearer nope\"));",
   "tasks": [
    {
     "prompt": "أضف تحقق من صلاحية توكن التجديد.",
     "hint": "exp.",
     "solution": "if (!rec || rec.exp < Date.now()) return { status: 401 };",
     "criteria": "التوكن المنتهي بيرفض."
    },
    {
     "prompt": "امنع تسجيل بريد مكرر بحروف مختلفة.",
     "hint": "toLowerCase.",
     "solution": "const key = email.trim().toLowerCase();",
     "criteria": "التكرار بيرفض."
    }
   ],
   "checks": [
    "أستخدم توكن قصير وتجديد.",
    "أخزن hash مش نص."
   ],
   "questions": [
    [
     "توكن في قاعدة البيانات كنص؟",
     [
      "خطر",
      "أسرع",
      "مطلوب"
     ],
     0,
     "النسخ الاحتياطي بيسرب."
    ],
    [
     "كل المسارات محمية؟",
     [
      "ما عدا الدخول والتسجيل",
      "أيوه",
      "ولا واحد"
     ],
     0,
     "الاستثناءات محددة."
    ]
   ],
   "progressKey": "backend-v1/project-auth"
  },
  {
   "title": "المشروع: التحقق",
   "goal": "توحد التحقق في مخططات.",
   "outcome": "مخطط لكل مورد ورسالة خطأ واضحة.",
   "sections": [
    [
     "المخططات",
     "مخطط لكل جسم: إنشاء مهمة، تعديل مهمة، إنشاء مشروع. نفس الحقل بيتحقق بنفس القاعدة في كل مكان."
    ],
    [
     "الرسالة",
     "خطأ لكل حقل مع اسم الحقل ورسالة قصيرة. الواجهة بتعرضها جنب الحقل، فالشكل مهم مش تجميلي."
    ],
    [
     "الوضع",
     "في التعديل الجزئي، الحقول اختيارية لكن أي حقل موجود بيتحقق. الفرق بين إنشاء وتعديل في الإلزام مش في القواعد."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحاكي مخططين: إنشاء وتعديل. في الكود الحقيقي zod بيغطي ده بـoptional وpartial."
    ]
   ],
   "code": "const rules = { title: { type: \"string\", min: 2, max: 120, required: true }, done: { type: \"boolean\" }, priority: { type: \"number\", min: 1, max: 3 } };\n\nfunction validate(body, partial = false) {\n  const errors = [];\n  const out = {};\n  for (const [k, r] of Object.entries(rules)) {\n    const has = Object.prototype.hasOwnProperty.call(body, k);\n    if (!has) { if (r.required && !partial) errors.push({ field: k, message: \"مطلوب\" }); continue; }\n    let v = body[k];\n    if (r.type === \"string\") { v = String(v).trim(); if (v.length < r.min || v.length > r.max) errors.push({ field: k, message: \"طول غير مناسب\" }); }\n    if (r.type === \"number\") { v = Number(v); if (!Number.isFinite(v) || v < r.min || v > r.max) errors.push({ field: k, message: \"رقم غير مناسب\" }); }\n    if (r.type === \"boolean\") v = v === true || v === \"true\";\n    out[k] = v;\n  }\n  return { errors, value: out };\n}\n\nconsole.log(validate({ title: \"مهمة\", priority: \"2\" }));\nconsole.log(validate({ done: true }, true));\nconsole.log(validate({ title: \"\" }));\nconsole.log(validate({}, true));",
   "tasks": [
    {
     "prompt": "أضف قاعدة طول للوصف اختياري.",
     "hint": "max.",
     "solution": "description: { type: \"string\", min: 0, max: 500 }",
     "criteria": "الوصف الطويل بيرفض."
    },
    {
     "prompt": "أرجع 422 مع كل الأخطاء.",
     "hint": "status.",
     "solution": "if (errors.length) return { status: 422, body: { errors } };",
     "criteria": "كل الأخطاء بتترجع مرة واحدة."
    }
   ],
   "checks": [
    "أوحد المخططات.",
    "أرجع أخطاء لكل حقل."
   ],
   "questions": [
    [
     "تعديل جزئي؟",
     [
      "بدون تحقق",
      "إلزام كامل",
      "حقول اختيارية بنفس القواعد"
     ],
     2,
     "الموجود بس بيتحقق."
    ],
    [
     "رسالة خطأ بلا اسم الحقل؟",
     [
      "مقبولة",
      "أفضل",
      "صعبة العرض"
     ],
     2,
     "الواجهة محتاجة الحقل."
    ]
   ],
   "progressKey": "backend-v1/project-validation"
  },
  {
   "title": "المشروع: الأخطاء واللوج",
   "goal": "توحد الأخطاء وتضيف لوج منظم.",
   "outcome": "معالج مركزي ولوج لكل طلب.",
   "sections": [
    [
     "المعالج",
     "middleware أخير بأربع معاملات بيحول أي خطأ لرد موحد، ويسجل التفاصيل. المعالجات بترمي AppError أو next(err)."
    ],
    [
     "اللوج",
     "لكل طلب معرّف ومدة وحالة. عند الخطأ، اللوج بيحتوي الكود والمسار ومعرّف المستخدم بدون أي سر."
    ],
    [
     "الاستجابة",
     "المستخدم بياخد رسالة قصيرة وكود. الفريق بياخد اللوج التفصيلي. الفصل ده أساسي في الإنتاج."
    ],
    [
     "شغّله على جهازك",
     "المثال بيجمع middleware اللوج ومعالج الأخطاء في تدفق واحد."
    ]
   ],
   "code": "class AppError extends Error { constructor(s, c, m) { super(m); this.status = s; this.code = c; } }\nconst logs = [];\n\nfunction requestLogger(req, res, next) {\n  req.id = \"r\" + (logs.length + 1);\n  req.t0 = Date.now();\n  next();\n}\n\nfunction errorHandler(err, req, res, next) {\n  const status = err.status || 500;\n  logs.push({ id: req.id, url: req.url, status, code: err.code || \"internal\", ms: Date.now() - req.t0 });\n  res.status = status;\n  res.body = { error: { code: err.code || \"internal\", message: status >= 500 ? \"خطأ غير متوقع\" : err.message }, requestId: req.id };\n}\n\nfunction handle(req, fn) {\n  const res = { status: 0, body: null };\n  requestLogger(req, res, () => {});\n  try { fn(req, res); } catch (e) { errorHandler(e, req, res); }\n  return res;\n}\n\nconsole.log(handle({ url: \"/tasks\" }, () => { throw new AppError(422, \"invalid\", \"العنوان مطلوب\"); }));\nconsole.log(handle({ url: \"/tasks\" }, () => { throw new Error(\"اتصال القاعدة انقطع\"); }));\nconsole.log(\"اللوجات:\", logs);",
   "tasks": [
    {
     "prompt": "أضف المستخدم للوج.",
     "hint": "req.user.",
     "solution": "logs.push({ id: req.id, userId: req.user?.id });",
     "criteria": "الحقل ظاهر بدون أسرار."
    },
    {
     "prompt": "أرجع requestId في كل خطأ.",
     "hint": "في الجسم.",
     "solution": "body: { error: {...}, requestId: req.id }",
     "criteria": "المعرّف موجود للدعم."
    }
   ],
   "checks": [
    "معالج واحد لكل الأخطاء.",
    "معرّف طلب في كل لوج."
   ],
   "questions": [
    [
     "requestId بيفيد مين؟",
     [
      "الكاش",
      "الدعم والتشخيص",
      "التصميم"
     ],
     1,
     "بيربط شكوى المستخدم باللوج."
    ],
    [
     "تفاصيل الخطأ للمستخدم؟",
     [
      "لأ",
      "أيوه",
      "في التطوير بس"
     ],
     0,
     "ممكن تكشف تفاصيل."
    ]
   ],
   "progressKey": "backend-v1/project-errors"
  },
  {
   "title": "المشروع: تقسيم الصفحات",
   "goal": "ترجع صفحات ببيانات وصفية.",
   "outcome": "رد فيه data وmeta كاملين.",
   "sections": [
    [
     "الشكل",
     "`{ data, meta: { total, page, limit, pages } }`. الواجهة بتحتاج total لبناء أزرار الصفحات، وبدونه بيبقى تخمين."
    ],
    [
     "الحدود",
     "limit بحد أقصى 100، وpage موجب. القيم الغلط بتتصحح أو ترفض، لكن متوصلش للاستعلام."
    ],
    [
     "الأداء",
     "استعلامين: واحد للصفوف وواحد للعدد، أو واحد بـcount(*) OVER(). الأفضل حسب الحجم، والقياس هو الحكم."
    ],
    [
     "شغّله على جهازك",
     "المثال بيحسب الصفحات والبيانات الوصفية. نفس الحساب في السيرفر بعد الاستعلام."
    ]
   ],
   "code": "const rows = Array.from({ length: 47 }, (_, i) => ({ id: i + 1 }));\n\nfunction paginate({ page = 1, limit = 10 }) {\n  page = Math.max(1, Math.floor(Number(page) || 1));\n  limit = Math.min(100, Math.max(1, Math.floor(Number(limit) || 10)));\n  const total = rows.length;\n  const pages = Math.ceil(total / limit);\n  const data = rows.slice((page - 1) * limit, (page - 1) * limit + limit);\n  return { data, meta: { total, page, limit, pages, hasNext: page < pages, hasPrev: page > 1 } };\n}\n\nconsole.log(paginate({ page: 1, limit: 10 }).meta);\nconsole.log(\"آخر صفحة:\", paginate({ page: 5, limit: 10 }).data.length);\nconsole.log(\"خارج النطاق:\", paginate({ page: 99 }).data.length);\nconsole.log(\"قيم غلط:\", paginate({ page: \"abc\", limit: 5000 }).meta);",
   "tasks": [
    {
     "prompt": "أضف روابط next/prev في meta.",
     "hint": "نصوص.",
     "solution": "links: { next: page < pages ? \"?page=\" + (page + 1) : null }",
     "criteria": "الروابط بتتحسب صح."
    },
    {
     "prompt": "ارفض page أكبر من pages.",
     "hint": "404 أو بيانات فاضية.",
     "solution": "if (page > pages) return { data: [], meta: { ...meta, page } };",
     "criteria": "السلوك محدد وواضح."
    }
   ],
   "checks": [
    "أرجع total مع الصفحة.",
    "أحدد حدود page وlimit."
   ],
   "questions": [
    [
     "بدون total؟",
     [
      "أفضل",
      "الواجهة بتخمن",
      "أسرع"
     ],
     1,
     "أزرار الصفحات محتاجاه."
    ],
    [
     "limit بلا حد أقصى؟",
     [
      "خطر استعلام تقيل",
      "مقبول",
      "أسرع"
     ],
     0,
     "لازم سقف."
    ]
   ],
   "progressKey": "backend-v1/project-pagination"
  },
  {
   "title": "المشروع: المرفقات",
   "goal": "تربط الملف بالمهمة.",
   "outcome": "رفع مع سجل في قاعدة البيانات.",
   "sections": [
    [
     "التدفق",
     "الملف بيتحقق ويتخزن باسم مولّد، وبعدها سجل في جدول attachments فيه المسار والنوع والحجم والمهمة."
    ],
    [
     "الاتساق",
     "لو فشل السجل بعد الحفظ، امسح الملف. ولو فشل الحفظ، مفيش سجل. التنظيف جزء من العملية مش تحسين."
    ],
    [
     "التحميل",
     "مسار التحميل بيفحص ملكية المهمة قبل إرسال الملف. بدون الفحص، أي حد يعرف المعرّف بيحمّل ملف غيره."
    ],
    [
     "شغّله على جهازك",
     "multer مع limits ثم insert في القاعدة. المثال بيحاكي التدفق والتنظيف."
    ]
   ],
   "code": "const files = new Map();\nconst rows = [];\nconst tasks = [{ id: 1, owner_id: 1 }];\n\nfunction upload({ taskId, userId, file }) {\n  const task = tasks.find(t => t.id === taskId && t.owner_id === userId);\n  if (!task) return { status: 404, body: \"المهمة غير موجودة\" };\n  if (file.bytes > 2_000_000) return { status: 413, body: \"الملف كبير\" };\n  const path = \"u\" + userId + \"-\" + Math.random().toString(36).slice(2, 8) + \".\" + file.ext;\n  files.set(path, file);\n  try {\n    if (file.bytes === 0) throw new Error(\"سجل فشل\");\n    rows.push({ id: rows.length + 1, task_id: taskId, path, mime: file.mime, bytes: file.bytes });\n  } catch (e) {\n    files.delete(path);\n    return { status: 500, body: \"فشل التسجيل وتم التنظيف\" };\n  }\n  return { status: 201, body: { id: rows.length, url: \"/files/\" + path } };\n}\n\nconsole.log(upload({ taskId: 1, userId: 1, file: { bytes: 1000, mime: \"image/png\", ext: \"png\" } }));\nconsole.log(upload({ taskId: 1, userId: 2, file: { bytes: 1000, mime: \"image/png\", ext: \"png\" } }));\nconsole.log(upload({ taskId: 1, userId: 1, file: { bytes: 0, mime: \"image/png\", ext: \"png\" } }));\nconsole.log(\"ملفات متبقية:\", files.size, \"| سجلات:\", rows.length);",
   "tasks": [
    {
     "prompt": "أضف فحص ملكية عند التحميل.",
     "hint": "join مع المهمة.",
     "solution": "const rec = rows.find(r => r.path === p); const ok = rec && tasks.find(t => t.id === rec.task_id && t.owner_id === userId);",
     "criteria": "غير المالك بياخد 404."
    },
    {
     "prompt": "أضف حذف مرفق مع تنظيف الملف.",
     "hint": "delete ثم files.delete.",
     "solution": "rows.splice(i, 1); files.delete(rec.path);",
     "criteria": "مفيش ملفات يتيمة."
    }
   ],
   "checks": [
    "أولد اسم آمن.",
    "أنظف عند فشل السجل."
   ],
   "questions": [
    [
     "تحميل بدون فحص ملكية؟",
     [
      "مقبول",
      "أسرع",
      "تسريب ملفات"
     ],
     2,
     "المعرّف مش سر."
    ],
    [
     "فشل السجل بعد الحفظ؟",
     [
      "أعد المحاولة للأبد",
      "اتركه",
      "امسح الملف"
     ],
     2,
     "التنظيف جزء من العملية."
    ]
   ],
   "progressKey": "backend-v1/project-upload"
  },
  {
   "title": "المشروع: الاختبارات",
   "goal": "تغطي المسارات المهمة.",
   "outcome": "مجموعة اختبارات تمر بأمر واحد.",
   "sections": [
    [
     "التغطية",
     "تسجيل، دخول، إنشاء مهمة، قائمة مقسمة، تعديل، حذف، منع الوصول لبيانات الغير، ورفض المدخلات. دي أقل تغطية مفيدة."
    ],
    [
     "العزل",
     "قاعدة اختبار وبيانات تُنشأ في الاختبار نفسه. الترتيب مش لازم يفرق، وكل اختبار مستقل."
    ],
    [
     "السرعة",
     "اختبارات الـAPI بتشتغل في ثواني. لو بطيئة، الفريق بيبطل يشغلها، والقيمة بتضيع."
    ],
    [
     "شغّله على جهازك",
     "`npm test` مع node:test وsupertest. المثال بيحاكي التغطية بالأمثلة الأساسية."
    ]
   ],
   "code": "let pass = 0, fail = 0;\nfunction test(n, fn) { try { fn(); pass++; console.log(\"✓ \" + n); } catch (e) { fail++; console.log(\"✗ \" + n + \" → \" + e.message); } }\nfunction eq(a, b) { if (a !== b) throw new Error(\"متوقع \" + b + \" وجاء \" + a); }\n\nfunction api(req, state) {\n  if (req.url === \"/auth/register\") { state.users.push(req.body); return 201; }\n  if (req.url === \"/tasks\" && req.method === \"POST\") return req.user ? 201 : 401;\n  if (req.url === \"/tasks/2\" && req.method === \"PATCH\") return req.user === 1 ? 200 : 403;\n  return 404;\n}\n\ntest(\"تسجيل\", () => { const s = { users: [] }; eq(api({ url: \"/auth/register\", body: { email: \"a@b\" } }, s), 201); eq(s.users.length, 1); });\ntest(\"إنشاء بدون توكن\", () => eq(api({ url: \"/tasks\", method: \"POST\" }, { users: [] }), 401));\ntest(\"تعديل مهمة الغير\", () => eq(api({ url: \"/tasks/2\", method: \"PATCH\", user: 9 }, { users: [] }), 403));\ntest(\"مسار مجهول\", () => eq(api({ url: \"/x\" }, { users: [] }), 404));\n\nconsole.log(\"نجح:\", pass, \"| فشل:\", fail);",
   "tasks": [
    {
     "prompt": "أضف اختبار للقائمة المقسمة.",
     "hint": "meta.total.",
     "solution": "test(\"قائمة\", () => eq(api({ url: \"/tasks\" }, { users: [] }), 200));",
     "criteria": "الاختبار بيغطي المسار."
    },
    {
     "prompt": "أضف اختبار لرفض جسم ناقص.",
     "hint": "422.",
     "solution": "test(\"جسم ناقص\", () => eq(api({ url: \"/tasks\", method: \"POST\", user: 1, body: {} }, { users: [] }), 422));",
     "criteria": "الحالة 422 متوقعة."
    }
   ],
   "checks": [
    "أغطي الصلاحيات.",
    "كل اختبار مستقل."
   ],
   "questions": [
    [
     "اختبارات بطيئة؟",
     [
      "أفضل",
      "الفريق بيبطل يشغلها",
      "أدق"
     ],
     1,
     "السرعة جزء من القيمة."
    ],
    [
     "اختبارات مترابطة؟",
     [
      "أسرع",
      "هشة",
      "مطلوبة"
     ],
     1,
     "العزل ضروري."
    ]
   ],
   "progressKey": "backend-v1/project-tests"
  },
  {
   "title": "المشروع: النشر",
   "goal": "تنشر الـAPI بشكل آمن.",
   "outcome": "قائمة خطوات نشر مع تحقق.",
   "sections": [
    [
     "الخطوات",
     "بناء، متغيرات بيئة على المنصة، ترحيل القاعدة، تشغيل، فحص /health، ومراقبة اللوج. كل خطوة ليها تحقق."
    ],
    [
     "الإعداد",
     "PORT من البيئة، SSL للقاعدة، ومفاتيح من مدير أسرار المنصة. مفيش ملف .env على السيرفر."
    ],
    [
     "الفحص",
     "health بيفحص السيرفر والقاعدة. لو القاعدة واقعة، الحالة لازم تقول كده، والمنصة تقدر تعيد التشغيل."
    ],
    [
     "شغّله على جهازك",
     "جرب النشر على منصة مجانية: متغيرات البيئة ثم deploy. المثال بيحاكي فحص الجاهزية."
    ]
   ],
   "code": "async function health({ dbUp, uptime, version }) {\n  const checks = { db: dbUp ? \"ok\" : \"fail\", uptime, version };\n  const ok = dbUp;\n  return { status: ok ? 200 : 503, body: { status: ok ? \"healthy\" : \"degraded\", checks } };\n}\n\n(async () => {\n  console.log(await health({ dbUp: true, uptime: 120, version: \"1.0.0\" }));\n  console.log(await health({ dbUp: false, uptime: 30, version: \"1.0.0\" }));\n  const steps = [\"بناء\", \"متغيرات البيئة\", \"ترحيل\", \"تشغيل\", \"فحص /health\", \"مراقبة اللوج\"];\n  steps.forEach((s, i) => console.log(i + 1, s));\n  console.log(\"التحقق بعد النشر:\", \"استدعاء /health ثم مسار محمي\");\n})();",
   "tasks": [
    {
     "prompt": "أضف فحص زمن الاستجابة.",
     "hint": "latency.",
     "solution": "checks.latency = Date.now() - t0;",
     "criteria": "القيمة ظاهرة في الرد."
    },
    {
     "prompt": "أرجع 503 لو القاعدة واقعة.",
     "hint": "الحالة.",
     "solution": "status: dbUp ? 200 : 503",
     "criteria": "المنصة تقدر تعرف الحالة."
    }
   ],
   "checks": [
    "أفحص الجاهزية بعد النشر.",
    "مفيش أسرار على القرص."
   ],
   "questions": [
    [
     "/health بيفحص القاعدة؟",
     [
      "لأ",
      "أفضل نعم",
      "ممنوع"
     ],
     1,
     "بيوضح الحالة الحقيقية."
    ],
    [
     "ملف .env على السيرفر؟",
     [
      "أيوه",
      "مطلوب",
      "لأ، مدير أسرار"
     ],
     2,
     "المنصة بتوفر المتغيرات."
    ]
   ],
   "progressKey": "backend-v1/project-deploy"
  },
  {
   "title": "المشروع: التوثيق",
   "goal": "توثق الـAPI للاستخدام.",
   "outcome": "وصف مسارات مع أمثلة ردود.",
   "sections": [
    [
     "المحتوى",
     "لكل مسار: الطريقة والمسار والجسم والردود المحتملة والمصادقة. الأمثلة أهم من الوصف الطويل."
    ],
    [
     "الشكل",
     "OpenAPI ملف YAML أو JSON، وواجهة تفاعلية من الملف. الملف بيتحفظ في المستودع وبيتحدث مع الكود."
    ],
    [
     "الحدود",
     "التوثيق بيتكتب مع الكود مش بعده. التوثيق المتأخر بيبقى غلط بسرعة، والتوثيق الغلط أسوأ من عدمه."
    ],
    [
     "شغّله على جهازك",
     "المثال بيطبع وصف مسار كامل. جرّب تكتبه في openapi.yaml وشغّل أي عارض."
    ]
   ],
   "code": "const doc = {\n  \"POST /tasks\": {\n    auth: \"Bearer\",\n    body: { title: \"string (2-120)\", priority: \"number (1-3) اختياري\" },\n    responses: { 201: \"{ data: { id, title, done } }\", 400: \"{ error }\", 401: \"{ error }\", 422: \"{ error: { errors } }\" },\n    example: { title: \"مراجعة الكود\", priority: 2 }\n  },\n  \"GET /tasks?page=1&limit=20\": {\n    auth: \"Bearer\",\n    body: null,\n    responses: { 200: \"{ data: [], meta: { total, page, pages } }\" },\n    example: null\n  }\n};\n\nObject.entries(doc).forEach(([k, v]) => {\n  console.log(k);\n  console.log(\"  المصادقة:\", v.auth);\n  console.log(\"  الردود:\", Object.keys(v.responses).join(\", \"));\n});\nconsole.log(\"عدد المسارات الموثقة:\", Object.keys(doc).length);\nconsole.log(\"كل مسار له أمثلة ردود؟\", Object.values(doc).every(v => Object.keys(v.responses).length > 0));",
   "tasks": [
    {
     "prompt": "أضف توثيق DELETE /tasks/:id.",
     "hint": "نفس الشكل.",
     "solution": "doc[\"DELETE /tasks/:id\"] = { auth: \"Bearer\", responses: { 204: \"بدون جسم\", 404: \"{ error }\" } };",
     "criteria": "المسار موثق بالردود."
    },
    {
     "prompt": "أضف مثال خطأ تحقق.",
     "hint": "422.",
     "solution": "example: { errors: [{ field: \"title\", message: \"مطلوب\" }] }",
     "criteria": "المثال موضح."
    }
   ],
   "checks": [
    "أوثق مع الكود.",
    "أوثق الردود المحتملة."
   ],
   "questions": [
    [
     "توثيق متأخر؟",
     [
      "بيبقى غلط",
      "أسرع",
      "مقبول"
     ],
     0,
     "بيتحدث مع الكود."
    ],
    [
     "أهم جزء في التوثيق؟",
     [
      "الشعار",
      "الوصف الطويل",
      "أمثلة الردود"
     ],
     2,
     "الأمثلة بتتستخدم فعليًا."
    ]
   ],
   "progressKey": "backend-v1/project-docs"
  },
  {
   "title": "المشروع النهائي",
   "goal": "تسلّم API كامل ومختبر.",
   "outcome": "خدمة منشورة موثقة ومختبرة.",
   "sections": [
    [
     "المطلوب",
     "API كامل: مستخدمين، مشاريع، مهام، مصادقة، صلاحيات، تقسيم صفحات، مرفقات، أخطاء موحدة، لوج، اختبارات، وتوثيق، ومنشور على رابط."
    ],
    [
     "الترتيب",
     "قاعدة ثم مسارات ثم مصادقة ثم تحقق ثم أخطاء ثم اختبارات ثم نشر. الترتيب ده بيقلل إعادة العمل."
    ],
    [
     "المراجعة",
     "افحص: مسار محمي بدون توكن، بيانات مستخدم تاني، جسم غلط، صفحة خارج النطاق، ملف كبير. الحالات دي بتكشف أغلب المشاكل."
    ],
    [
     "شغّله على جهازك",
     "المثال قائمة تسليم. كل بند لازم يتأكد من الرابط المنشور مش من الجهاز المحلي بس."
    ]
   ],
   "code": "const brief = [\n  \"تسجيل ودخول وتجديد توكن\",\n  \"مسارات مشاريع ومهام بفحص ملكية\",\n  \"تحقق موحد وأخطاء موحدة\",\n  \"تقسيم صفحات مع meta\",\n  \"رفع مرفق محدود النوع والحجم\",\n  \"اختبارات تغطي الصلاحيات\",\n  \"لوج بمعرّف طلب\",\n  \"توثيق OpenAPI\",\n  \"نشر مع /health\"\n];\n\nlet done = 0;\nbrief.forEach((b, i) => { done++; console.log(\"✓\", i + 1, b); });\nconsole.log(\"مكتمل:\", done, \"من\", brief.length, \"| النسبة:\", Math.round(done / brief.length * 100) + \"%\");\nconsole.log(\"الخطوة التالية:\", \"راجع كل بند على الرابط المنشور\");\nconsole.log(\"ثم:\", \"اطلب مراجعة كود من شخص تاني\");",
   "tasks": [
    {
     "prompt": "أضف بند نسخ احتياطي للقاعدة.",
     "hint": "عنصر في القائمة.",
     "solution": "brief.push(\"نسخ احتياطي وجدولة\");",
     "criteria": "البند ظاهر في القائمة."
    },
    {
     "prompt": "اكتب وصف تسليم في تلات جمل.",
     "hint": "ما بنيته، ما اختبرته، ما تعرفه بعد كده.",
     "solution": "// تلات جمل محددة بدون مبالغة",
     "criteria": "الوصف موجز وواضح."
    }
   ],
   "checks": [
    "أراجع الحالات الحدية.",
    "أختبر الرابط المنشور."
   ],
   "questions": [
    [
     "التسليم بدون رابط منشور؟",
     [
      "ناقص",
      "مقبول",
      "أفضل"
     ],
     0,
     "المنشور هو الدليل."
    ],
    [
     "مراجعة كود من شخص تاني؟",
     [
      "زيادة",
      "ممنوعة",
      "مفيدة جدًا"
     ],
     2,
     "بتكشف عمى المؤلف."
    ]
   ],
   "progressKey": "backend-v1/project-final"
  }
 ],
 "exam": [
  [
   "Node.js إيه؟",
   [
    "لغة جديدة",
    "متصفح",
    "بيئة تشغيل لـJavaScript"
   ],
   2,
   "بيشغل JS على السيرفر بمحرك V8."
  ],
  [
   "Promise بينفذ إمتى؟",
   [
    "قبل setTimeout",
    "بعد setTimeout",
    "فورًا"
   ],
   0,
   "الميكروتاسك بتيجي الأول."
  ],
  [
   "require بيتحمل إمتى؟",
   [
    "بعد الرد",
    "وقت التنفيذ",
    "قبل التشغيل"
   ],
   1,
   "بيتحمل في مكانه."
  ],
  [
   "readFileSync في سيرفر؟",
   [
    "مقبول",
    "بيوقف كل الطلبات",
    "أسرع"
   ],
   1,
   "الخيط واحد."
  ],
  [
   "قيم الاستعلام نوعها؟",
   [
    "أرقام",
    "نصوص",
    "منطقية"
   ],
   1,
   "محتاجة تحويل."
  ],
  [
   "جسم الطلب بيوصل إزاي؟",
   [
    "كامل مرة واحدة",
    "على قطع تحتاج تجميع",
    "مش بيوصل"
   ],
   1,
   "لازم تجمعه قبل القراءة."
  ],
  [
   "package-lock.json؟",
   [
    "سر",
    "يتحفظ في المستودع",
    "يتشال"
   ],
   1,
   "بيثبت الشجرة."
  ],
  [
   "npm start بيعمل إيه؟",
   [
    "بيثبت",
    "بينشر",
    "بيشغل script.start"
   ],
   2,
   "واجهة التشغيل."
  ],
  [
   ".env في المستودع؟",
   [
    "أيوه",
    "لو صغير",
    "لأ"
   ],
   2,
   "فيه أسرار محلية."
  ],
  [
   "JSON غلط يرجّع؟",
   [
    "400",
    "500",
    "200"
   ],
   0,
   "الطلب نفسه غلط."
  ],
  [
   "Promise.all بترجع إمتى؟",
   [
    "فورًا",
    "لما كلهم يخلصوا",
    "لما أول واحد يخلص"
   ],
   1,
   "أو أول رفض."
  ],
  [
   "خطأ غير متوقع يرجّع؟",
   [
    "400",
    "200",
    "500"
   ],
   2,
   "مسؤولية السيرفر."
  ],
  [
   "res.json بيعمل إيه؟",
   [
    "يرد JSON بترويسة",
    "ينشر",
    "يقرا ملف"
   ],
   0,
   "نوع المحتوى بيتحدد تلقائي."
  ],
  [
   "المسار العام قبل الخاص؟",
   [
    "بياخد الطلب",
    "مفيش فرق",
    "أسرع"
   ],
   0,
   "الترتيب بيأثر."
  ],
  [
   "req.params.id نوعه؟",
   [
    "رقم",
    "نص",
    "كائن"
   ],
   1,
   "لازم تحويل."
  ],
  [
   "sort حر من المستخدم؟",
   [
    "مفيد",
    "مطلوب",
    "خطر SQL"
   ],
   2,
   "لازم قائمة مسموحة."
  ],
  [
   "middleware بدون next؟",
   [
    "خطأ",
    "بتكمل",
    "بتوقف السلسلة"
   ],
   2,
   "مطلوب في الرفض."
  ],
  [
   "توكن ناقص يرجّع؟",
   [
    "500",
    "401",
    "403"
   ],
   1,
   "الهوية مش مثبتة."
  ],
  [
   "middleware الأخطاء كام معامل؟",
   [
    "2",
    "3",
    "4"
   ],
   2,
   "Express بيميزه بالعدد."
  ],
  [
   "خدمة مجلد المشروع كله؟",
   [
    "مفيدة",
    "عادية",
    "خطر تسريب"
   ],
   2,
   "فيه أسرار وملفات مصدر."
  ],
  [
   "حقول زايدة في الجسم؟",
   [
    "تتحذف",
    "خطأ",
    "تتحفظ"
   ],
   0,
   "التحقق بيحدد المسموح."
  ],
  [
   "204 معها جسم؟",
   [
    "اختياري",
    "أيوه",
    "لأ"
   ],
   2,
   "بدون محتوى."
  ],
  [
   "PATCH بيعمل إيه؟",
   [
    "حذف",
    "استبدال كامل",
    "تعديل جزئي"
   ],
   2,
   "PUT للاستبدال."
  ],
  [
   "فلتر الحالة مكانه؟",
   [
    "جسم الطلب",
    "مسار جديد",
    "الاستعلام"
   ],
   2,
   "الفلترة مش مورد جديد."
  ],
  [
   "معرّف الصف عادةً؟",
   [
    "مفتاح أساسي",
    "مش لازم",
    "نص حر"
   ],
   0,
   "المفتاح بيميز الصف."
  ],
  [
   "ON DELETE CASCADE؟",
   [
    "يترك orphans",
    "يحذف الأبناء",
    "يمنع الحذف"
   ],
   1,
   "قرار عمل صريح."
  ],
  [
   "UPDATE بدون WHERE؟",
   [
    "خطأ صياغة",
    "يعدل كل الصفوف",
    "آمن"
   ],
   1,
   "خطر حقيقي."
  ],
  [
   "دمج قيمة في نص SQL؟",
   [
    "خطر حقن",
    "أسرع",
    "مقبول"
   ],
   0,
   "لازم معامل مربوط."
  ],
  [
   "LEFT JOIN بيرجع؟",
   [
    "المتطابق فقط",
    "كل صفوف الشمال",
    "كل حاجة"
   ],
   1,
   "مع null لو مفيش تطابق."
  ],
  [
   "واحد لكثير بيتعمل بـ؟",
   [
    "مفتاح أجنبي في جدول الكتير",
    "جدول وسيط",
    "نص JSON"
   ],
   0,
   "المعرّف بيربط."
  ],
  [
   "الفهرس بيسرع؟",
   [
    "الكتابة",
    "كل حاجة",
    "القراءة بشرط"
   ],
   2,
   "الكتابة بتبطأ."
  ],
  [
   "HAVING بيفلتر إمتى؟",
   [
    "بعد الترتيب",
    "بعد التجميع",
    "قبله"
   ],
   1,
   "WHERE قبله."
  ],
  [
   "Pool بيفيد في إيه؟",
   [
    "إعادة استخدام الاتصالات",
    "نسخ احتياطي",
    "تشفير"
   ],
   0,
   "الاتصال مكلف."
  ],
  [
   "Pool كبير دايمًا أفضل؟",
   [
    "لأ",
    "أيوه",
    "مفيش فرق"
   ],
   0,
   "بيستهلك موارد القاعدة."
  ],
  [
   "معاملة على Pool مباشرة؟",
   [
    "أيوه",
    "أسرع",
    "لأ، اتصال مخصص"
   ],
   2,
   "العمليات لازم على نفس الاتصال."
  ],
  [
   "كلمة المرور بتتخزن؟",
   [
    "كنص",
    "في الكوكي",
    "كـhash"
   ],
   2,
   "الهاش بس."
  ],
  [
   "SHA-256 لكلمات المرور؟",
   [
    "خطر",
    "مثالي",
    "مطلوب"
   ],
   0,
   "سريع جدًا للتخمين."
  ],
  [
   "HttpOnly بيمنع إيه؟",
   [
    "التشفير",
    "قراءة الكوكي من JS",
    "الإرسال"
   ],
   1,
   "حماية من XSS."
  ],
  [
   "حمولة JWT؟",
   [
    "مقروءة",
    "سرية",
    "مشفرة"
   ],
   0,
   "base64 مش تشفير."
  ],
  [
   "توكن وصول طويل؟",
   [
    "خطر لو اتسرب",
    "مطلوب",
    "أفضل"
   ],
   0,
   "المدة القصيرة بتحمي."
  ],
  [
   "admin محتاج فحص ملكية؟",
   [
    "لأ غالبًا",
    "أيوه دايمًا",
    "مش مهم"
   ],
   0,
   "الدور بيكفي في الحالة دي."
  ],
  [
   "اسم ملف من المستخدم للتخزين؟",
   [
    "مقبول",
    "خطر مسار",
    "أسرع"
   ],
   1,
   "لازم اسم مولّد."
  ],
  [
   "كل حاجة مستوى error؟",
   [
    "بيلغي الإشارة",
    "مفيد",
    "مطلوب"
   ],
   0,
   "لازم تفريق."
  ],
  [
   "429 معناها؟",
   [
    "غير موجود",
    "خطأ سيرفر",
    "محاولات كتير"
   ],
   2,
   "حد المحاولات."
  ],
  [
   "نجمة مع كوكيز؟",
   [
    "ممنوعة",
    "أسرع",
    "مطلوبة"
   ],
   0,
   "المتصفح بيرفضها."
  ],
  [
   "اسم عمود كمعامل مربوط؟",
   [
    "أسرع",
    "مش ممكن، قائمة مسموحة",
    "ممكن"
   ],
   1,
   "المعاملات للقيم فقط."
  ],
  [
   "اختبار بيعتمد على بيانات قديمة؟",
   [
    "أفضل",
    "سريع",
    "هش"
   ],
   2,
   "لازم تنظيف."
  ],
  [
   "تعديل يدوي على الإنتاج؟",
   [
    "أسرع",
    "مقبول",
    "بيخلق فرق غير موثق"
   ],
   2,
   "لازم من ملف."
  ],
  [
   "نطاق مفتوح في البداية؟",
   [
    "أفضل",
    "بيأخر التسليم",
    "مطلوب"
   ],
   1,
   "النطاق المحدود بيسلم."
  ],
  [
   "الفهرس على عمود الربط؟",
   [
    "زيادة",
    "ممنوع",
    "ضروري عمليًا"
   ],
   2,
   "أكثر استعلام في المشروع."
  ],
  [
   "فحص الملكية بعد الجلب؟",
   [
    "أقل أمانًا",
    "أفضل",
    "أسرع"
   ],
   0,
   "الاستعلام الأنسب."
  ],
  [
   "توكن في قاعدة البيانات كنص؟",
   [
    "أسرع",
    "مطلوب",
    "خطر"
   ],
   2,
   "النسخ الاحتياطي بيسرب."
  ],
  [
   "تعديل جزئي؟",
   [
    "حقول اختيارية بنفس القواعد",
    "بدون تحقق",
    "إلزام كامل"
   ],
   0,
   "الموجود بس بيتحقق."
  ],
  [
   "requestId بيفيد مين؟",
   [
    "الكاش",
    "الدعم والتشخيص",
    "التصميم"
   ],
   1,
   "بيربط شكوى المستخدم باللوج."
  ],
  [
   "بدون total؟",
   [
    "أفضل",
    "الواجهة بتخمن",
    "أسرع"
   ],
   1,
   "أزرار الصفحات محتاجاه."
  ],
  [
   "تحميل بدون فحص ملكية؟",
   [
    "مقبول",
    "أسرع",
    "تسريب ملفات"
   ],
   2,
   "المعرّف مش سر."
  ],
  [
   "اختبارات بطيئة؟",
   [
    "أفضل",
    "الفريق بيبطل يشغلها",
    "أدق"
   ],
   1,
   "السرعة جزء من القيمة."
  ],
  [
   "/health بيفحص القاعدة؟",
   [
    "ممنوع",
    "لأ",
    "أفضل نعم"
   ],
   2,
   "بيوضح الحالة الحقيقية."
  ],
  [
   "توثيق متأخر؟",
   [
    "بيبقى غلط",
    "أسرع",
    "مقبول"
   ],
   0,
   "بيتحدث مع الكود."
  ],
  [
   "التسليم بدون رابط منشور؟",
   [
    "أفضل",
    "ناقص",
    "مقبول"
   ],
   1,
   "المنشور هو الدليل."
  ],
  [
   "إيه أخطر خطأ في استعلام SQL؟",
   [
    "استخدام WHERE",
    "استخدام LIMIT",
    "دمج نص المستخدم في الاستعلام"
   ],
   2,
   "ده حقن SQL."
  ],
  [
   "قيمة جاية من المستخدم في استعلام؟",
   [
    "معامل مربوط",
    "نص مدموج",
    "متغير عام"
   ],
   0,
   "الربط بيمنع الحقن."
  ],
  [
   "كلمة مرور مخزنة كـSHA-256؟",
   [
    "خطر",
    "مثالي",
    "مطلوب"
   ],
   0,
   "سريع جدًا للتخمين."
  ],
  [
   "توكن وصول مدته يوم كامل؟",
   [
    "أفضل",
    "مطلوب",
    "خطر لو اتسرب"
   ],
   2,
   "القصير أأمن."
  ],
  [
   "أفضل مكان لفحص ملكية المورد؟",
   [
    "في الواجهة",
    "بعد الجلب في الكود",
    "في الاستعلام نفسه"
   ],
   2,
   "بيقلل التسريب."
  ],
  [
   "middleware الأخطاء في Express؟",
   [
    "أربع معاملات في الآخر",
    "أول السلسلة",
    "بدون next"
   ],
   0,
   "Express بيميزه بالعدد."
  ],
  [
   "رد 201 بييجي مع؟",
   [
    "حذف",
    "إنشاء مورد",
    "خطأ"
   ],
   1,
   "نجاح مع إنشاء."
  ],
  [
   "رد 204 لازم يكون؟",
   [
    "فيه جسم",
    "JSON فقط",
    "بدون جسم"
   ],
   2,
   "بدون محتوى."
  ],
  [
   "تحقق المدخلات في الواجهة كفاية؟",
   [
    "أيوه",
    "في الإنتاج بس",
    "لأ"
   ],
   2,
   "السيرفر لازم يتحقق."
  ],
  [
   "معاملة على Pool مباشرة؟",
   [
    "أيوه",
    "أسرع",
    "لأ، اتصال مخصص"
   ],
   2,
   "كل العمليات على نفس الاتصال."
  ],
  [
   "الفهرس بيسرع؟",
   [
    "الكتابة",
    "كل حاجة",
    "قراءة بشرط"
   ],
   2,
   "الكتابة بتبطأ."
  ],
  [
   "حجم Pool كبير دايمًا أفضل؟",
   [
    "لأ",
    "مفيش فرق",
    "أيوه"
   ],
   0,
   "بيستهلك موارد القاعدة."
  ],
  [
   "اسم ملف مرفوع للتخزين؟",
   [
    "المسار الكامل",
    "مولّد عشوائي",
    "اسم المستخدم"
   ],
   1,
   "اسم المستخدم خطر مسار."
  ],
  [
   "CORS بيحمي؟",
   [
    "السيرفر",
    "القاعدة",
    "المستخدم في المتصفح"
   ],
   2,
   "سياسة متصفح."
  ],
  [
   "حد المحاولات مكانه؟",
   [
    "الكوكي",
    "السيرفر",
    "الواجهة"
   ],
   1,
   "الواجهة ممكن تتخطى."
  ],
  [
   "توكن تجديد بيتخزن؟",
   [
    "كنص",
    "بدون تخزين",
    "كـhash"
   ],
   2,
   "زي كلمة المرور."
  ],
  [
   "ترحيل قاعدة البيانات؟",
   [
    "تعديل يدوي",
    "ملف مرقّم بيتطبق مرة",
    "نسخ الجدول"
   ],
   1,
   "نفس التغييرات على كل بيئة."
  ],
  [
   "لوج بدون معرّف طلب؟",
   [
    "أفضل",
    "أسرع",
    "تتبع صعب"
   ],
   2,
   "اللوجات مش هتترابط."
  ],
  [
   "/health بيفحص؟",
   [
    "السيرفر والقاعدة",
    "الواجهة",
    "الشهادة"
   ],
   0,
   "جاهزية حقيقية."
  ],
  [
   "اختبارات الـAPI لازم تغطي؟",
   [
    "لا شيء",
    "المسار الناجح بس",
    "الصلاحيات والفشل"
   ],
   2,
   "أهم الثغرات."
  ]
 ]
};
