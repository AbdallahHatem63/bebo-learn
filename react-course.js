/* كورس React الكامل لنيكسورا — ملف بيانات واحد، بيتحمّل عند الطلب. */
window.NX_REACT_COURSE = {
 "id": "react-complete",
 "version": 1,
 "name": "React",
 "title": "React من الصفر للاحتراف",
 "subtitle": "كورس واحد متصل: JSX والمكوّنات والحالة والتأثيرات والتوجيه والسياق والأداء والاختبار، ومشروع نهائي كامل",
 "description": "كورس React كامل بالمصري: ٦٠ درس متسلسل من JSX والخصائص والحالة لحد التأثيرات والجلب والتوجيه والسياق وreducers وcustom hooks والأداء والاختبار، مع تمرينين وسؤالين تثبيت لكل درس، وامتحان نهائي بنسبة نجاح ٨٠٪.",
 "lang": "react",
 "level": "من الصفر",
 "passRate": 0.8,
 "projectLesson": 60,
 "progressPrefix": "react-v1/",
 "sources": [
  {
   "label": "React — Learn",
   "url": "https://react.dev/learn"
  },
  {
   "label": "React — API Reference (Hooks)",
   "url": "https://react.dev/reference/react"
  },
  {
   "label": "React — Thinking in React",
   "url": "https://react.dev/learn/thinking-in-react"
  },
  {
   "label": "MDN — Web APIs",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API"
  },
  {
   "label": "web.dev — Learn Performance",
   "url": "https://web.dev/learn/performance"
  },
  {
   "label": "htm (Hyperscript Tagged Markup)",
   "url": "https://github.com/developit/htm"
  }
 ],
 "lessons": [
  {
   "title": "أول مكوّن: JSX بدون build",
   "goal": "تفهم إن الواجهة دالة بترجع شكل، وتكتب أول مكوّن.",
   "outcome": "مكوّن بيرجع عنوان ونص وبيتعرض على الصفحة.",
   "sections": [
    [
     "الواجهة = دالة",
     "في React المكوّن دالة بترجع شكل الواجهة. بتنادي الدالة، وبترجع عناصر، والمكتبة بتحولها لعناصر في الصفحة. الفكرة بسيطة، وكل حاجة بعد كده تفاصيل عليها."
    ],
    [
     "الشكل بنكتبه إزاي",
     "الكورس ده بيستخدم htm: قالب موسوم `html` بيشبه JSX بالظبط لكن من غير build ولا Babel. الفرق الأساسي إن المكوّن بيتكتب `<${Comp} />` بدل `<Comp />`، والباقي زي ما هو. الملفات الصغيرة اللي بتتحمل مع الصفحة هي React وReactDOM وhtm."
    ],
    [
     "التركيب",
     "بنعمل حاوية `#root`، وبعدين `mount(html`<${App} />`)` بيعرض المكوّن جواها. `mount` دالة جاهزة في بيئة الكورس وبتلف على `ReactDOM.createRoot`. أي تغيير في الحالة بعد كده React بيتولاه."
    ],
    [
     "قواعد الشكل",
     "القالب بيرجع عنصر واحد في الجذر. الأسماء بتيجي بـclassName مش class، والأحداث بـonClick مش onclick. الوسوم بتتقفل دايmًا، حتى الفاضي زي `<img />`. الأخطاء دي أشهر سبب لشاشة بيضاء."
    ]
   ],
   "code": "function App() {\n  return html`<div>\n    <h1>أهلاً بيك في React</h1>\n    <p>أول مكوّن شغال على الصفحة.</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"اتعرض المكوّن\");",
   "tasks": [
    {
     "prompt": "غيّر النص لاسمك، وشوف المعاينة.",
     "hint": "عدّل النص جوه الـh1.",
     "solution": "function App() {\n  return html`<h1>أهلاً يا عبدالله</h1>`;\n}\nmount(html`<${App} />`);",
     "criteria": "الاسم ظاهر في الصفحة."
    },
    {
     "prompt": "أضف عنصر قائمة تحته.",
     "hint": "عنصر واحد في الجذر، والباقي جواه.",
     "solution": "function App() {\n  return html`<div><h1>عنوان</h1><ul><li>أول</li></ul></div>`;\n}",
     "criteria": "العنوان والقائمة الاتنين ظاهرين."
    }
   ],
   "checks": [
    "أعرف إن المكوّن دالة بترجع شكل.",
    "أستخدم className مش class."
   ],
   "questions": [
    [
     "المكوّن في React إيه؟",
     [
      "كائن بيانات",
      "ملف HTML",
      "دالة بترجع شكل"
     ],
     2,
     "الدوال هي وحدة البناء الأساسية."
    ],
    [
     "ليه بنكتب <${Comp} /> بدل <Comp />؟",
     [
      "لأننا بنستخدم htm مش JSX المترجم",
      "خطأ إملائي",
      "لأن المكوّن نص"
     ],
     0,
     "htm بياخد قيم جاهزة بين ${}."
    ]
   ],
   "progressKey": "react-v1/jsx"
  },
  {
   "title": "المكوّنات: تقسيم الواجهة",
   "goal": "تقسم الصفحة لمكوّنات صغيرة قابلة لإعادة الاستخدام.",
   "outcome": "صفحة فيها مكوّن رأس ومكوّن بطاقة.",
   "sections": [
    [
     "ليه نقسم",
     "المكوّن الصغير بيعمل حاجة واحدة، وبيبقى أسهل في القراءة والتعديل. لو الملف بقى صفحة كاملة، ابدأ فصل الأجزاء اللي بتتكرر أو بتتغير لوحدها."
    ],
    [
     "التسمية",
     "اسم المكوّن بحرف كبير: Header, TaskCard, App. الحرف الكبير مش ذوق، ده اللي بيفرق المكوّن عن وسم HTML العادي. الأسماء بتبدأ بوصف اللي بيظهر، مش تقنية."
    ],
    [
     "التركيب",
     "المكوّن بيرجع مكوّنات تانية جواه. الشجرة دي هي واجهتك. لو شجرة عميقة جدًا، غالبًا فيه تفصيل زيادة، ومحتاج تجميع."
    ],
    [
     "ملف واحد ولا ملفات",
     "في المشاريع الصغيرة، ملف واحد فيه كام مكوّن مقبول. في المشروع الكبير، ملف لكل مكوّن. القرار بيتوقف على الحجم والفريق، مش قاعدة ثابتة."
    ]
   ],
   "code": "function Header() {\n  return html`<h2 style=${{ margin: \"0 0 8px\" }}>مهامي</h2>`;\n}\n\nfunction TaskCard({ title }) {\n  return html`<div style=${{ border: \"1px solid #ddd\", borderRadius: \"8px\", padding: \"8px\", marginBottom: \"6px\" }}>\n    ${title}\n  </div>`;\n}\n\nfunction App() {\n  return html`<div>\n    <${Header} />\n    <${TaskCard} title=\"قراءة درس\" />\n    <${TaskCard} title=\"تمرين\" />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"عدد البطاقات: 2\");",
   "tasks": [
    {
     "prompt": "اعمل مكوّن Footer فيه نص صغير، وحطه تحت.",
     "hint": "مكوّن جديد + استخدامه في App.",
     "solution": "function Footer() { return html`<p style=${{ fontSize: \"12px\" }}>نهاية القائمة</p>`; }\n// ثم في App: <${Footer} />",
     "criteria": "الفوتر ظاهر تحت البطاقات."
    },
    {
     "prompt": "استخرج البطاقة لمكوّن لوحدها لو لسه جوه App.",
     "hint": "دالة جديدة بترجع نفس الشكل.",
     "solution": "function TaskCard({ title }) { return html`<div>${title}</div>`; }",
     "criteria": "App بيستخدم المكوّن الجديد."
    }
   ],
   "checks": [
    "أسمي المكوّنات بحرف كبير.",
    "أقسم لما الجزء يتكرر."
   ],
   "questions": [
    [
     "اسم المكوّن يبدأ بحرف كبير ليه؟",
     [
      "للأداء",
      "للترتيب",
      "عشان يفرق عن وسم HTML"
     ],
     2,
     "الفرق ده أساسي في التحويل."
    ],
    [
     "شجرة مكوّنات عميقة جدًا؟",
     [
      "أسرع",
      "مطلوبة",
      "علامة على تفصيل زيادة"
     ],
     2,
     "غالبًا محتاجة تجميع."
    ]
   ],
   "progressKey": "react-v1/components"
  },
  {
   "title": "props: تمرير البيانات",
   "goal": "تمرر قيم للمكوّن وتعرضها.",
   "outcome": "بطاقة بتستقبل عنوان وحالة وتنسق نفسها.",
   "sections": [
    [
     "القراءة",
     "props بتيجي كمعامل أول للدالة. التفكيك `{ title, done }` بيخلي اللي المكوّن بيستخدمه واضح. props للقراءة بس، والتعديل بيبقى في المكان اللي بيملك الحالة."
    ],
    [
     "القيم الافتراضية",
     "`{ done = false }` بتدي قيمة افتراضية لما الحقل مش متمرر. القيمة الافتراضية بتمنع undefined في العرض. استخدمها للحقول الاختيارية، وسيب الإلزامي بدونها عشان الأخطاء تبان بدري."
    ],
    [
     "الأنواع",
     "مفيش تحقق تلقائي في المتصفح، فالمكوّن محتاج يتعامل مع الغلط: نص أو رقم، أو مصفوفة فاضية. `Array.isArray` وحماية القيم بيمنعوا أعطال غامضة."
    ],
    [
     "تمرير الدوال",
     "props ممكن تكون دالة: `onToggle=${() => setDone(true)}`. ده اللي بيخلي المكوّن يتفاعل مع الأب. القاعدة: الأب بيملك الحالة، الابن بيبلّغ بالأحداث."
    ]
   ],
   "code": "function TaskCard({ title, done = false, tags = [] }) {\n  const style = { border: \"1px solid #ddd\", borderRadius: \"8px\", padding: \"8px\", marginBottom: \"6px\", background: done ? \"#ecfdf5\" : \"#fff\" };\n  return html`<div style=${style}>\n    <strong>${done ? \"✓ \" : \"• \"}${title}</strong>\n    <div style=${{ fontSize: \"12px\", color: \"#555\" }}>${tags.length} وسم</div>\n  </div>`;\n}\n\nfunction App() {\n  return html`<div>\n    <${TaskCard} title=\"قراءة\" done=${true} tags=${[\"درس\"]} />\n    <${TaskCard} title=\"تمرين\" />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "مرّر عدد ساعات للمكوّن واعرضه.",
     "hint": "prop جديد + قراءة في الدالة.",
     "solution": "function TaskCard({ title, hours = 0 }) { return html`<div>${title} · ${hours} س</div>`; }\n// <${TaskCard} title=\"أ\" hours=${2} />",
     "criteria": "الساعات ظاهرة."
    },
    {
     "prompt": "مرّر دالة onDone واستدعيها بضغطة.",
     "hint": "onClick=${() => onDone()}.",
     "solution": "function TaskCard({ title, onDone }) { return html`<button onClick=${() => onDone(title)}>خلصت</button>`; }",
     "criteria": "الدالة بتتنفذ في الأب."
    }
   ],
   "checks": [
    "أفكك props في المعامل.",
    "أدي قيم افتراضية للحقول الاختيارية."
   ],
   "questions": [
    [
     "props قابلة للتعديل جوه المكوّن؟",
     [
      "أيوه",
      "لو const",
      "لأ، للقراءة بس"
     ],
     2,
     "الملكية للأب."
    ],
    [
     "القيمة الافتراضية بتتفعل إمتى؟",
     [
      "دايمًا",
      "لما تكون null بس",
      "لما القيمة undefined"
     ],
     2,
     "التفكيك بيشتغل على undefined."
    ]
   ],
   "progressKey": "react-v1/props"
  },
  {
   "title": "children والتركيب",
   "goal": "تبني مكوّن حاوية بيستقبل محتوى.",
   "outcome": "مكوّن Card بيلف أي محتوى تمرره.",
   "sections": [
    [
     "children",
     "أي حاجة بين فتح وقفل المكوّن بتوصل في prop اسمه children. ده بيخلي الحاوية مرنة بدون props مخصوصة لكل حالة. أنسب من تمرير نص أو عنصر باسم مخصص."
    ],
    [
     "الحاوية",
     "مكوّن Card بيلف محتوى بإطار وحشوة، والمحتوى بيتحدد وقت الاستخدام. النمط ده بيوحد الشكل عبر الصفحة، والتغيير بيتم في مكان واحد."
    ],
    [
     "التركيب مقابل الوراثة",
     "React بيفضل التركيب. لو محتاج نسخة معدلة من مكوّن، مرر props أو children بدل ما تعمل نسخة مكررة. التكرار بيخلي الإصلاح في أكتر من مكان."
    ],
    [
     "قواعد",
     "children ممكن تكون نص أو عنصر أو مصفوفة. بتتعرض بـ`${children}` جوه الشكل. لو مش ممررة، بتظهر فاضية، وممكن تحط بديل افتراضي."
    ]
   ],
   "code": "function Card({ children, title }) {\n  return html`<section style=${{ border: \"1px solid #ddd\", borderRadius: \"10px\", padding: \"10px\", marginBottom: \"8px\" }}>\n    ${title ? html`<h3 style=${{ margin: \"0 0 6px\" }}>${title}</h3>` : null}\n    ${children}\n  </section>`;\n}\n\nfunction App() {\n  return html`<div>\n    <${Card} title=\"مهام\">\n      <p>قراءة درس</p>\n      <p>تمرين</p>\n    <//>\n    <${Card}>\n      <em>محتوى بدون عنوان</em>\n    <//>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"اتعرض\");",
   "tasks": [
    {
     "prompt": "اعمل مكوّن Box بيلف محتواه بإطار متقطع.",
     "hint": "border dashed + children.",
     "solution": "function Box({ children }) { return html`<div style=${{ border: \"1px dashed #999\", padding: \"8px\" }}>${children}</div>`; }",
     "criteria": "أي محتوى بيتلف صح."
    },
    {
     "prompt": "استخدم Box مرتين بمحتوى مختلف.",
     "hint": "استخدام متكرر بنفس المكوّن.",
     "solution": "html`<div><${Box}>أ<//><${Box}>ب<//></div>`",
     "criteria": "الصندوقين ظاهرين بمحتوى مختلف."
    }
   ],
   "checks": [
    "أستخدم children للحاويات.",
    "أفضل التركيب على التكرار."
   ],
   "questions": [
    [
     "children بتيجي منين؟",
     [
      "من الحالة",
      "من props.name",
      "من المحتوى بين الوسمين"
     ],
     2,
     "أي محتوى جوه المكوّن."
    ],
    [
     "نسخة معدلة من مكوّن؟",
     [
      "أورّث",
      "أعمل نسخة مكررة",
      "أمرر props/children"
     ],
     2,
     "التركيب أوضح وأسهل صيانة."
    ]
   ],
   "progressKey": "react-v1/children"
  },
  {
   "title": "العرض الشرطي",
   "goal": "تعرض عناصر حسب الشروط بدون تعقيد.",
   "outcome": "رسالة بتظهر لما القائمة فاضية وتختفي لما فيها عناصر.",
   "sections": [
    [
     "التعبير المباشر",
     "جوه `${}` تقدر تحط أي تعبير زي `${done ? «تم» : «ناقص»}`. القوالب بتسمح بالمنطق العادي، فمفيش داعي لأدوات خاصة للشروط البسيطة."
    ],
    [
     "&& و||",
     "`${items.length && html`<ul>...`}` بيعرض العنصر لو الشرط صحيح. خد بالك: لو الشرط رقم صفر، هيتعرض 0 على الشاشة. استخدم `items.length > 0 &&` أو `? :` لتجنب الحالة دي."
    ],
    [
     "null مش مشكلة",
     "لو رجعت null أو false، React مش بيرسم حاجة. ده الطريق النظيف لإخفاء عنصر. undefined كمان مقبول، لكن النص الفاضي بيتعرض كمساحة."
    ],
    [
     "الفصل",
     "لو الشرط معقد، احسبه في متغير قبل الشكل. الشكل بيبقى أسهل في القراءة، والمنطق بيبقى قابل للاختبار. القاعدة: متحطش منطق كتير جوه القالب."
    ]
   ],
   "code": "function App() {\n  const items = [];\n  const loading = false;\n\n  if (loading) return html`<p>جاري التحميل...</p>`;\n\n  return html`<div>\n    <h3>القائمة</h3>\n    ${items.length > 0\n      ? html`<ul>${items.map(t => html`<li key=${t}>${t}</li>`)}</ul>`\n      : html`<p style=${{ color: \"#666\" }}>مفيش عناصر لسه</p>`}\n    <p>${items.length === 0 ? \"ابدأ بإضافة عنصر\" : \"عندك \" + items.length + \" عنصر\"}</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"الحالة: فاضية\");",
   "tasks": [
    {
     "prompt": "اعرض رسالة خطأ لو فيه قيمة error.",
     "hint": "شرط مع null.",
     "solution": "const error = \"فشل\";\n// ${error ? html`<p style=${{color:\"#b91c1c\"}}>${error}</p>` : null}",
     "criteria": "الرسالة بتظهر بس لما فيه خطأ."
    },
    {
     "prompt": "غيّر loading لـtrue وشوف الفرق.",
     "hint": "قيمة منطقية في الأعلى.",
     "solution": "const loading = true;",
     "criteria": "الصفحة بتعرض حالة التحميل بس."
    }
   ],
   "checks": [
    "أستخدم ? : للشروط البسيطة.",
    "أتجنب 0 في &&."
   ],
   "questions": [
    [
     "items.length && <ul> وlength = 0؟",
     [
      "مفيش حاجة",
      "بيتعرض 0",
      "خطأ"
     ],
     1,
     "الصفر قيمة تُعرض في الشكل."
    ],
    [
     "رجوع null من مكوّن؟",
     [
      "بيرسم فراغ",
      "خطأ",
      "مش بيرسم حاجة"
     ],
     2,
     "الطريقة النظيفة للإخفاء."
    ]
   ],
   "progressKey": "react-v1/conditional"
  },
  {
   "title": "القوائم وkey",
   "goal": "تعرض مصفوفة عناصر وتعرف ليه key مهم.",
   "outcome": "قائمة مهام بتتعرض من مصفوفة بدون تحذيرات.",
   "sections": [
    [
     "map",
     "بتحول المصفوفة لمصفوفة عناصر: `items.map(it => html`<li>${it.title}</li>`)`. الناتج بيتحط جوه `${}`. نفس فكرة map في JavaScript العادي."
    ],
    [
     "key",
     "key معرّف ثابت للعنصر، وبيخلي React يعرف أنهي عنصر اتغير أو اتشال. الفهرس مش معرّف مناسب لو القائمة بتتعدل، لأن الفهارس بتتحرك. استخدم id من البيانات."
    ],
    [
     "إعادة الترتيب",
     "مع key صحيح، إعادة الترتيب بتعمل نقل مش إعادة بناء. النتيجة أداء أفضل وحالة العناصر بتحافظ على مكانها. مع key غلط، ممكن حالة عنصر تتنقل لعنصر تاني."
    ],
    [
     "قائمة فاضية",
     "map على مصفوفة فاضية بترجع مصفوفة فاضية، والنتيجة إن مفيش عناصر. الحالة دي محتاجة رسالة زي ما عملنا في الدرس اللي فات."
    ]
   ],
   "code": "const tasks = [\n  { id: \"t1\", title: \"قراءة\", done: true },\n  { id: \"t2\", title: \"تمرين\", done: false }\n];\n\nfunction TaskList({ items }) {\n  if (!items.length) return html`<p>مفيش مهام</p>`;\n  return html`<ul>\n    ${items.map(it => html`<li key=${it.id}>${it.done ? \"✓\" : \"•\"} ${it.title}</li>`)}\n  </ul>`;\n}\n\nfunction App() {\n  return html`<div><h3>المهام</h3><${TaskList} items=${tasks} /></div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"عدد المهام:\", tasks.length);",
   "tasks": [
    {
     "prompt": "أضف مهمة تالتة للمصفوفة.",
     "hint": "id فريد.",
     "solution": "tasks.push({ id: \"t3\", title: \"مراجعة\", done: false });",
     "criteria": "التالتة ظاهرة والقائمة مرتبة."
    },
    {
     "prompt": "غيّر key للفهرس وشوف التحذير.",
     "hint": "index بدل id.",
     "solution": "items.map((it, i) => html`<li key=${i}>...`)",
     "criteria": "تفهم ليه الفهرس مش مناسب."
    }
   ],
   "checks": [
    "أستخدم key من البيانات.",
    "أتعامل مع القائمة الفاضية."
   ],
   "questions": [
    [
     "key بيفيد في إيه؟",
     [
      "الترتيب الأبجدي",
      "التنسيق",
      "تحديد هوية العنصر"
     ],
     2,
     "بيخلي React يعرف اللي اتغير."
    ],
    [
     "الفهرس كـkey مع الحذف؟",
     [
      "مثالي",
      "ممكن يلخبط الحالة",
      "أسرع"
     ],
     1,
     "الفهارس بتتحرك بعد الحذف."
    ]
   ],
   "progressKey": "react-v1/lists"
  },
  {
   "title": "الأحداث",
   "goal": "تستجيب لضغطات وإدخال المستخدم.",
   "outcome": "زرار بيرد على الضغط بتغيير نص.",
   "sections": [
    [
     "الصيغة",
     "`onClick=${handler}` مع دالة، مش نص. أسماء الأحداث بـcamelCase: onClick, onChange, onSubmit. الفرق عن HTML إنك بتمرر دالة مش كود نصي."
    ],
    [
     "كائن الحدث",
     "الدالة بتستقبل حدث فيه target وpreventDefault. للأزرار والنماذج، preventDefault بيوقف السلوك الافتراضي زي إعادة تحميل الصفحة."
    ],
    [
     "التمرير للابن",
     "الابن بيستقبل الدالة كـprop ويناديها. متبعتش setState نفسه كأنه عام، ابعت حدث بمعنى: onToggle, onDelete. ده بيخلي المكوّن مستقل عن طريقة الأب."
    ],
    [
     "الأداء",
     "إنشاء دالة جوه الشكل مع كل رسم مقبول في معظم الحالات. لو المكوّن بيتعاد رسمه مئات المرات، وقتها تفكر في useCallback. متبدأش بالتحسين."
    ]
   ],
   "code": "function App() {\n  const [clicks, setClicks] = React.useState(0);\n\n  function handleClick(e) {\n    console.log(\"نوع الحدث:\", e.type);\n    setClicks(c => c + 1);\n  }\n\n  return html`<div>\n    <button onClick=${handleClick}>اضغط</button>\n    <p>عدد الضغطات: ${clicks}</p>\n    <button onClick=${() => setClicks(0)}>تصفير</button>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف زرار بيطرح واحد.",
     "hint": "setClicks(c => c - 1).",
     "solution": "html`<button onClick=${() => setClicks(c => c - 1)}>ناقص</button>`",
     "criteria": "العدد بيقل مع الضغط."
    },
    {
     "prompt": "امنع إرسال فورم بـpreventDefault.",
     "hint": "onSubmit=${e => e.preventDefault()}.",
     "solution": "html`<form onSubmit=${e => { e.preventDefault(); console.log(\"اتمنع\"); }}><button>إرسال</button></form>`",
     "criteria": "الصفحة مش بتعمل reload."
    }
   ],
   "checks": [
    "أمرر دالة للحدث.",
    "أستخدم preventDefault في الفورم."
   ],
   "questions": [
    [
     "onClick بتاخد إيه؟",
     [
      "بولين",
      "نص كود",
      "دالة"
     ],
     2,
     "دالة جاهزة أو سهمية."
    ],
    [
     "الابن يستقبل setState مباشرة؟",
     [
      "الأفضل حدث بمعنى",
      "أفضل حاجة",
      "ممنوع"
     ],
     0,
     "بيقلل الترابط."
    ]
   ],
   "progressKey": "react-v1/events"
  },
  {
   "title": "useState: أول حالة",
   "goal": "تخلي المكوّن يفتكر قيمة وتعيد الرسم.",
   "outcome": "عدّاد بيتغير ويظهر فورًا.",
   "sections": [
    [
     "الصيغة",
     "`const [n, setN] = React.useState(0)` بترجع القيمة ودالة التعديل. تغيير القيمة بيعيد رسم المكوّن. الحالة خاصة بكل نسخة من المكوّن."
    ],
    [
     "التحديث الدالي",
     "`setN(n + 1)` بيستخدم قيمة وقت الرسم، و`setN(c => c + 1)` بيستخدم أحدث قيمة. لو بتحدث بناءً على القيمة السابقة، استخدم الصيغة الدالية. الفرق بيبان في التحديثات المتتالية."
    ],
    [
     "مش فورية",
     "القيمة مش بتتغير في نفس السطر. لو طبعت `n` بعد `setN` هتلاقي القديمة. القيمة الجديدة بتظهر في الرسم التالي. ده مصدر لبس كبير في البداية."
    ],
    [
     "الحالة الأولية",
     "لو الحساب الأولي تقيل، مرر دالة: `useState(() => compute())`. الدالة بتتنفذ مرة واحدة. للحسابات البسيطة، القيمة المباشرة كفاية."
    ]
   ],
   "code": "function Counter() {\n  const [n, setN] = React.useState(0);\n\n  return html`<div>\n    <p>القيمة: ${n}</p>\n    <button onClick=${() => setN(n + 1)}>+1</button>\n    <button onClick=${() => setN(c => c + 2)}>+2</button>\n    <button onClick=${() => setN(0)}>تصفير</button>\n  </div>`;\n}\n\nmount(html`<${Counter} />`);\nconsole.log(\"العدّاد جاهز\");",
   "tasks": [
    {
     "prompt": "اعمل عدّاد بينقص واحد.",
     "hint": "setN(c => c - 1).",
     "solution": "html`<button onClick=${() => setN(c => c - 1)}>-1</button>`",
     "criteria": "النقص بيشتغل صح."
    },
    {
     "prompt": "اشرح ليه setN(n+1) مرتين في نفس الدالة بتزود واحد.",
     "hint": "القيمة من الرسم الحالي.",
     "solution": "// الاتنين بيقروا نفس n، فالناتج واحد\nsetN(n + 1); setN(n + 1);",
     "criteria": "الشرح بيوضح الفرق مع الصيغة الدالية."
    }
   ],
   "checks": [
    "أستخدم setN(c => c + 1) عند الاعتماد على السابق.",
    "أعرف إن التغيير مش فوري."
   ],
   "questions": [
    [
     "setN ثم طباعة n في نفس الدالة؟",
     [
      "undefined",
      "القيمة الجديدة",
      "القيمة القديمة"
     ],
     2,
     "الرسم التالي هو اللي بيشوفها."
    ],
    [
     "التحديث بناءً على القيمة السابقة؟",
     [
      "setN(n+1)",
      "الاتنين زي بعض",
      "setN(c => c+1)"
     ],
     2,
     "الصيغة الدالية بتقرا أحدث قيمة."
    ]
   ],
   "progressKey": "react-v1/use-state"
  },
  {
   "title": "حالة كائن وتحديثها بأمان",
   "goal": "تحدث كائن حالة بدون فقدان الحقول.",
   "outcome": "نموذج مهمة بيتحدث فيه حقل واحد والباقي سليم.",
   "sections": [
    [
     "النسخ",
     "الحالة بتتحدث بنسخة: `setTask({ ...task, done: true })`. التعديل المباشر مش بيرسم، وأحيانًا بيرسم بقيم غلط. النسخة بتحافظ على الباقي وبتدي React إشارة واضحة."
    ],
    [
     "المتداخل",
     "للكائن المتداخل، انسخ كل مستوى: `{ ...task, meta: { ...task.meta, x: 1 } }`. النسخة السطحية بتشارك المستويات الداخلية. النقطة دي سبب أخطاء تحديث متوقعة."
    ],
    [
     "مصفوفة في الحالة",
     "`setItems([...items, newItem])` للإضافة، و`map` للتعديل، و`filter` للحذف. نفس أنماط JavaScript اللي اتعلمتها، بس بترجع حالة جديدة."
    ],
    [
     "أكتر من حقل",
     "لو الحقول كتير ومترابطة، useReducer أنضف. useState مناسب للحقول القليلة. الاختيار للوضوح، مش لأن أحدهما أقوى."
    ]
   ],
   "code": "function TaskEditor() {\n  const [task, setTask] = React.useState({ title: \"قراءة\", done: false, tags: [\"درس\"] });\n\n  const toggle = () => setTask(t => ({ ...t, done: !t.done }));\n  const rename = () => setTask(t => ({ ...t, title: t.title + \"!\" }));\n\n  return html`<div>\n    <p>${task.done ? \"✓\" : \"•\"} ${task.title} · ${task.tags.length} وسم</p>\n    <button onClick=${toggle}>تبديل</button>\n    <button onClick=${rename}>إضافة علامة</button>\n  </div>`;\n}\n\nmount(html`<${TaskEditor} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف وسم للمصفوفة جوه الحالة.",
     "hint": "انسخ المصفوفة.",
     "solution": "setTask(t => ({ ...t, tags: [...t.tags, \"جديد\"] }));",
     "criteria": "العدد بيزيد والكائن سليم."
    },
    {
     "prompt": "حدّث حقل متداخل بدون فقدان الباقي.",
     "hint": "نسخ مستوى بمستوى.",
     "solution": "setTask(t => ({ ...t, meta: { ...t.meta, note: \"x\" } }));",
     "criteria": "الحقول التانية زي ما هي."
    }
   ],
   "checks": [
    "أنسخ قبل التعديل.",
    "أنسخ المستويات المتداخلة."
   ],
   "questions": [
    [
     "التعديل المباشر على الحالة؟",
     [
      "شغال",
      "أسرع",
      "مش مضمون ومش بيرسم صح"
     ],
     2,
     "React بيقارن بالمرجع."
    ],
    [
     "تحديث كائن متداخل؟",
     [
      "لازم نسخ كل مستوى",
      "delete",
      "نسخة سطحية كفاية"
     ],
     0,
     "المستويات الداخلية مشتركة."
    ]
   ],
   "progressKey": "react-v1/state-object"
  },
  {
   "title": "رفع الحالة للأعلى",
   "goal": "تشارك حالة بين مكوّنين عبر الأب.",
   "outcome": "قائمة وعدّاد بيتحدثوا من نفس الحالة.",
   "sections": [
    [
     "المشكلة",
     "لو كل مكوّن عنده نسخة من البيانات، هيحصل اختلاف. الحل: الحالة تترفع لأقرب أب مشترك، والأبناء يستقبلوها props."
    ],
    [
     "التمرير لتحت",
     "الأب بيمرر البيانات ودوال التعديل. الابن بينادي الدالة عند الحدث. مسار واحد للبيانات ومسار واحد للأحداث، وده اللي بيخلي السلوك متوقع."
    ],
    [
     "الحالة المشتقة",
     "العدّاد مش حالة تانية، هو `items.filter(i => i.done).length`. تخزينه في useState بيعرضك لتضارب. احسبه وقت الرسم."
    ],
    [
     "العمق",
     "لو التمرير بقى عميق جدًا، Context بيقلل الوسيط. لكن ابدأ بالتمرير الصريح، لأنه أوضح وبيخلي الاعتماديات مرئية."
    ]
   ],
   "code": "function Counter({ done, total }) {\n  return html`<p>خلصت ${done} من ${total}</p>`;\n}\n\nfunction List({ items, onToggle }) {\n  return html`<ul>\n    ${items.map(it => html`<li key=${it.id}>\n      <button onClick=${() => onToggle(it.id)}>${it.done ? \"✓\" : \"•\"}</button>\n      ${it.title}\n    </li>`)}\n  </ul>`;\n}\n\nfunction App() {\n  const [items, setItems] = React.useState([\n    { id: 1, title: \"قراءة\", done: false },\n    { id: 2, title: \"تمرين\", done: true }\n  ]);\n  const toggle = id => setItems(list => list.map(i => i.id === id ? { ...i, done: !i.done } : i));\n  const done = items.filter(i => i.done).length;\n\n  return html`<div>\n    <${Counter} done=${done} total=${items.length} />\n    <${List} items=${items} onToggle=${toggle} />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف مكوّن بيعرض نص المهام المنجزة.",
     "hint": "مرر المصفوفة المفلترة.",
     "solution": "html`<${DoneList} items=${items.filter(i => i.done)} />`",
     "criteria": "القائمة بتتحدث مع التبديل."
    },
    {
     "prompt": "احسب النسبة بدل عدّاد منفصل.",
     "hint": "قسمة وتقريب.",
     "solution": "const pct = items.length ? Math.round(done / items.length * 100) : 0;",
     "criteria": "النسبة بتتحدث تلقائيًا."
    }
   ],
   "checks": [
    "أرفع الحالة لأقرب أب مشترك.",
    "أحسب المشتق وقت الرسم."
   ],
   "questions": [
    [
     "مكوّنين محتاجين نفس البيانات؟",
     [
      "كل واحد نسخة",
      "الحالة في الأب المشترك",
      "localStorage"
     ],
     1,
     "مصدر واحد للحقيقة."
    ],
    [
     "العدّاد المشتق يتخزن في useState؟",
     [
      "لأ، يتحسب",
      "أيوه",
      "لو كبير"
     ],
     0,
     "التخزين بيعرضك للتضارب."
    ]
   ],
   "progressKey": "react-v1/lifting-state"
  },
  {
   "title": "حقول خاضعة للتحكم",
   "goal": "تربط قيمة الحقل بالحالة.",
   "outcome": "حقل بيعرض القيمة ويتحدث مع كل حرف.",
   "sections": [
    [
     "value + onChange",
     "`value=${text}` مع `onChange=${e => setText(e.target.value)}` بيخلي الحالة مصدر الحقيقة. الحقل بيعرض اللي في الحالة، وأي تغيير بيرجع للحالة أولًا."
    ],
    [
     "ليه",
     "التحكم بيسمح بالتحقق الفوري، والتفريغ بعد الإرسال، والتنسيق. وكمان بيمنع اختلاف الواجهة عن البيانات. النمط ده هو الافتراضي في React."
    ],
    [
     "بدون تحكم",
     "لو ما استخدمتش value، الحقل غير خاضع للتحكم، والقيمة بتتقرأ بـref. مفيد للحقول البسيطة أو الملفات، لكنه أقل قابلية للتحكم."
    ],
    [
     "حقل واحد لعدة",
     "كائن في الحالة مع `[name]: value` بيتعامل مع نموذج كامل بدالة واحدة. النمط ده بيقلل التكرار بشكل كبير."
    ]
   ],
   "code": "function Search() {\n  const [q, setQ] = React.useState(\"\");\n  const items = [\"JavaScript\", \"React\", \"CSS\", \"HTML\"];\n  const shown = items.filter(x => x.toLowerCase().includes(q.trim().toLowerCase()));\n\n  return html`<div>\n    <input value=${q} onChange=${e => setQ(e.target.value)} placeholder=\"ابحث\" aria-label=\"بحث\" />\n    <p>${shown.length} نتيجة</p>\n    <ul>${shown.map(x => html`<li key=${x}>${x}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${Search} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف زرار يمسح الحقل.",
     "hint": "setQ(\"\").",
     "solution": "html`<button onClick=${() => setQ(\"\")}>مسح</button>`",
     "criteria": "الحقل والقائمة بيرجعوا فاضيين."
    },
    {
     "prompt": "اربط حقول نموذج بكائن واحد.",
     "hint": "setForm(f => ({...f, [e.target.name]: e.target.value})).",
     "solution": "const [form, setForm] = React.useState({ title: \"\", qty: \"\" });\n// onChange=${e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))}",
     "criteria": "الحقلين بيتحدثوا بدالة واحدة."
    }
   ],
   "checks": [
    "أستخدم value مع onChange.",
    "أستخدم [name] للنماذج."
   ],
   "questions": [
    [
     "حقل بـvalue بدون onChange؟",
     [
      "بيبقى للقراءة بس",
      "أسرع",
      "شغال"
     ],
     0,
     "React هيحذرك."
    ],
    [
     "الحقل غير الخاضع للتحكم بيتقرأ إزاي؟",
     [
      "props",
      "ref",
      "value"
     ],
     1,
     "القيمة في الـDOM نفسه."
    ]
   ],
   "progressKey": "react-v1/controlled"
  },
  {
   "title": "إرسال النماذج",
   "goal": "تقرا النموذج وتتحقق منه وتضيف عنصر.",
   "outcome": "نموذج بيضيف مهمة للقائمة مع رفض الفاضي.",
   "sections": [
    [
     "preventDefault",
     "`onSubmit` لازم يمنع السلوك الافتراضي، وإلا الصفحة بتعيد التحميل. السطر ده أول حاجة في أي معالج إرسال."
    ],
    [
     "القراءة",
     "لو الحقول خاضعة للتحكم، القيم موجودة في الحالة. لو مش خاضعة، استخدم ref أو FormData. النمط الخاضع أبسط للتحقق."
    ],
    [
     "التحقق",
     "افحص القيمة بعد trim، واعرض رسالة جنب الحقل. الحالة دي بتتحسن لو الرسالة مرتبطة بالحقل بـaria-describedby."
    ],
    [
     "بعد الإرسال",
     "فضّي الحقول ورجّع التركيز لأول حقل. التفاصيل دي بتمنع ضغط متكرر وتحسن التجربة."
    ]
   ],
   "code": "function App() {\n  const [title, setTitle] = React.useState(\"\");\n  const [items, setItems] = React.useState([]);\n  const [error, setError] = React.useState(\"\");\n\n  function onSubmit(e) {\n    e.preventDefault();\n    const v = title.trim();\n    if (!v) { setError(\"اكتب عنوان المهمة\"); return; }\n    setItems(list => [...list, { id: Date.now(), title: v }]);\n    setTitle(\"\");\n    setError(\"\");\n  }\n\n  return html`<div>\n    <form onSubmit=${onSubmit}>\n      <input name=\"title\" value=${title} onChange=${e => setTitle(e.target.value)} placeholder=\"مهمة جديدة\" aria-label=\"مهمة جديدة\" />\n      <button>إضافة</button>\n    </form>\n    ${error ? html`<p style=${{ color: \"#b91c1c\", fontSize: \"13px\" }}>${error}</p>` : null}\n    <ul>${items.map(it => html`<li key=${it.id}>${it.title}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "امنع إضافة مهمة مكررة.",
     "hint": "فحص some قبل الإضافة.",
     "solution": "if (items.some(i => i.title === v)) { setError(\"مهمة مكررة\"); return; }",
     "criteria": "التكرار بيترفض برسالة."
    },
    {
     "prompt": "رجّع التركيز للحقل بعد الإضافة.",
     "hint": "ref أو id مع focus.",
     "solution": "// استخدم useRef للحقل ثم inputRef.current.focus()",
     "criteria": "الحقل جاهز للكتابة فورًا."
    }
   ],
   "checks": [
    "أمنع السلوك الافتراضي.",
    "أتحقق بعد trim."
   ],
   "questions": [
    [
     "نسيان preventDefault في onSubmit؟",
     [
      "مفيش مشكلة",
      "النموذج بيتقفل",
      "الصفحة بتعمل reload"
     ],
     2,
     "السلوك الافتراضي بيروح للسيرفر."
    ],
    [
     "أين تعرض رسالة الخطأ؟",
     [
      "في صفحة تانية",
      "في الكونسول",
      "جنب الحقل"
     ],
     2,
     "قريبة من مصدر المشكلة."
    ]
   ],
   "progressKey": "react-v1/forms"
  },
  {
   "title": "useEffect: أول تأثير",
   "goal": "تنفذ شغل بعد الرسم وتفهم دوره.",
   "outcome": "عنوان الصفحة بيتغير حسب الحالة.",
   "sections": [
    [
     "التوقيت",
     "useEffect بتتنفذ بعد ما الصفحة تترسم. بتستخدمها للحاجات اللي مش جزء من الشكل: تغيير عنوان الصفحة، تخزين، طلب شبكة، أو مؤقت. حساب الشكل نفسه مكانه في الدالة مش في التأثير."
    ],
    [
     "الاستخدام",
     "`React.useEffect(() => { document.title = t; }, [t])` بيشتغل بعد الرسم، وكل مرة t تتغير. التنفيذ بعد الرسم مهم، لأن الـDOM جاهز والتحديث مش بيوقف الواجهة."
    ],
    [
     "مش للرسم",
     "لو حطيت حساب في useEffect وبتحطه في الحالة، هتاخد رسم زيادة. القيم المشتقة تتحسب في الدالة مباشرة. التأثير للحاجات الخارجية بس."
    ],
    [
     "الترتيب",
     "التأثيرات بتتنفذ بالترتيب بعد الرسم، والأب قبل الابن في التنظيف. الترتيب ده بيبان لما يكون فيه أكتر من تأثير. متعتمدش عليه في منطق حساس، ووضّح الاعتماديات بدل ما تسيبها للصدفة."
    ]
   ],
   "code": "function App() {\n  const [name, setName] = React.useState(\"عبدالله\");\n\n  React.useEffect(() => {\n    document.title = \"أهلاً \" + name;\n    console.log(\"التأثير اشتغل:\", name);\n  }, [name]);\n\n  return html`<div>\n    <input value=${name} onChange=${e => setName(e.target.value)} aria-label=\"الاسم\" />\n    <p>اكتب وشوف عنوان التاب بيتغير.</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "سجّل عدد مرات التغيير في الكونسول.",
     "hint": "استخدم متغير جوه التأثير.",
     "solution": "let n = 0;\nReact.useEffect(() => { n++; console.log(\"تغيير\", n); }, [name]);",
     "criteria": "العدد بيزيد مع كل تغيير للاسم."
    },
    {
     "prompt": "غيّر لون خلفية الصفحة حسب الحالة.",
     "hint": "document.body.style.",
     "solution": "React.useEffect(() => { document.body.style.background = name ? \"#fff\" : \"#fee\"; }, [name]);",
     "criteria": "الخلفية بتتغير مع الحالة."
    }
   ],
   "checks": [
    "أستخدم useEffect للحاجات الخارجية.",
    "أحسب المشتق في الدالة مش في التأثير."
   ],
   "questions": [
    [
     "useEffect بتتنفذ إمتى؟",
     [
      "وقت الاستيراد",
      "بعد الرسم",
      "قبل الرسم"
     ],
     1,
     "ده اللي بيخليها آمنة للـDOM."
    ],
    [
     "حساب قيمة للعرض مكانه فين؟",
     [
      "جوه useEffect",
      "في دالة المكوّن",
      "في useState"
     ],
     1,
     "الحساب مش تأثير خارجي."
    ]
   ],
   "progressKey": "react-v1/effect-basics"
  },
  {
   "title": "مصفوفة الاعتماديات",
   "goal": "تتحكم في وقت تنفيذ التأثير.",
   "outcome": "تأثير بيشتغل مرة واحدة وتأثير تاني مع كل تغيير.",
   "sections": [
    [
     "تلات حالات",
     "من غير مصفوفة: بعد كل رسم. بمصفوفة فاضية: مرة واحدة بعد أول رسم. بمصفوفة فيها قيم: كل مرة واحدة منهم تتغير. الاختيار بيحدد السلوك كله."
    ],
    [
     "القيم المطلوبة",
     "كل قيمة من بره التأثير وبتتستخدم جواه لازم تكون في المصفوفة. لو نسيتها، التأثير بيشوف قيمة قديمة، وده اسمه closure قديم. الأخطاء دي صعبة التتبع."
    ],
    [
     "الدوال",
     "الدالة المعرفة جوه المكوّن بتتغير مع كل رسم، فحطها في المصفوفة بيخلي التأثير يشتغل كل مرة. الحل: عرّفها جوه التأثير، أو استخدم useCallback لو لازم تتمرر."
    ],
    [
     "القراءة",
     "مصفوفة الاعتماديات جزء من عقد التأثير. لو حسيت إنك بتكذب عليها عشان تمنع تكرار، ده مؤشر إن فيه خطأ في التصميم، مش حل."
    ]
   ],
   "code": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [count, setCount] = React.useState(0);\n\n  React.useEffect(() => {\n    console.log(\"مرة واحدة عند التحميل\");\n  }, []);\n\n  React.useEffect(() => {\n    console.log(\"البحث اتغير:\", q);\n  }, [q]);\n\n  React.useEffect(() => {\n    console.log(\"رسم جديد\");\n  });\n\n  return html`<div>\n    <input value=${q} onChange=${e => setQ(e.target.value)} aria-label=\"بحث\" />\n    <button onClick=${() => setCount(c => c + 1)}>زيادة ${count}</button>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "خلي تأثير يشتغل مرة واحدة بس.",
     "hint": "مصفوفة فاضية.",
     "solution": "React.useEffect(() => { console.log(\"مرة\"); }, []);",
     "criteria": "بيتنفذ مرة واحدة عند التحميل."
    },
    {
     "prompt": "صلّح تأثير بيستخدم قيمة قديمة.",
     "hint": "ضيف القيمة للمصفوفة.",
     "solution": "React.useEffect(() => { console.log(q); }, [q]);",
     "criteria": "التأثير بيشوف أحدث قيمة."
    }
   ],
   "checks": [
    "أحدد المصفوفة حسب الغرض.",
    "أحط كل قيمة خارجية مستخدمة."
   ],
   "questions": [
    [
     "مصفوفة فاضية معناها؟",
     [
      "كل رسم",
      "أبدًا",
      "مرة واحدة"
     ],
     2,
     "بعد أول رسم بس."
    ],
    [
     "نسيان قيمة في المصفوفة؟",
     [
      "مفيش أثر",
      "قيمة قديمة جوه التأثير",
      "خطأ فوري"
     ],
     1,
     "الـclosure بيحتفظ بالقيمة القديمة."
    ]
   ],
   "progressKey": "react-v1/effect-deps"
  },
  {
   "title": "تنظيف التأثير",
   "goal": "تلغي المؤقتات والمستمعات عند التغيير أو الإزالة.",
   "outcome": "مؤقت بيوقف لما المكوّن يتشال.",
   "sections": [
    [
     "دالة التنظيف",
     "لو رجعت دالة من التأثير، React بيناديها قبل التشغيل التالي وقبل إزالة المكوّن. ده مكان إلغاء المؤقتات والمستمعات والطلبات."
    ],
    [
     "الترتيب",
     "عند تغيير الاعتماديات: تنظيف النسخة القديمة ثم تشغيل الجديدة. الترتيب ده بيمنع تكرار المستمعات، وده أشهر تسريب في React."
    ],
    [
     "بعد الإزالة",
     "لو المكوّن اتشال، التنظيف بيتنفذ. بدون التنظيف، المؤقت بيكمل ويحاول يحدث حالة مش موجودة. السلوك ده مش بيبان في التطوير السريع، لكنه بيظهر في الاستخدام الطويل."
    ],
    [
     "الوضوح",
     "خلي كل تأثير يمسك حاجة واحدة وينظفها. التأثير اللي بيعمل حاجتين مختلفتين بيصعب تنظيفه وقراءته. الفصل بيقلل الأخطاء."
    ]
   ],
   "code": "function Clock() {\n  const [t, setT] = React.useState(0);\n\n  React.useEffect(() => {\n    const id = setInterval(() => setT(x => x + 1), 500);\n    console.log(\"بدأ المؤقت\");\n    return () => {\n      clearInterval(id);\n      console.log(\"اتنظف المؤقت\");\n    };\n  }, []);\n\n  return html`<div>\n    <p>ثواني: ${t}</p>\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>افتح الكونسول وشوف بداية ونهاية المؤقت.</p>\n  </div>`;\n}\n\nfunction App() {\n  const [show, setShow] = React.useState(true);\n  return html`<div>\n    <button onClick=${() => setShow(s => !s)}>إظهار/إخفاء</button>\n    ${show ? html`<${Clock} />` : html`<p>المؤقت واقف</p>`}\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف مستمع keydown مع تنظيف.",
     "hint": "addEventListener + removeEventListener.",
     "solution": "React.useEffect(() => {\n  const h = e => console.log(e.key);\n  document.addEventListener(\"keydown\", h);\n  return () => document.removeEventListener(\"keydown\", h);\n}, []);",
     "criteria": "المستمع بيتشال عند الإزالة."
    },
    {
     "prompt": "اشرح ليه المؤقت بدون تنظيف مشكلة.",
     "hint": "بيفضل شغال بعد الإزالة.",
     "solution": "// المؤقت بيكمل ويحدث حالة مكوّن اتشال",
     "criteria": "الشرح بيذكر التحديث بعد الإزالة."
    }
   ],
   "checks": [
    "أرجع دالة تنظيف.",
    "أنظف كل مورد خارجي."
   ],
   "questions": [
    [
     "دالة التنظيف بتتنفذ إمتى؟",
     [
      "مرة واحدة",
      "قبل كل تشغيل وبعد الإزالة",
      "أبدًا"
     ],
     1,
     "قبل النسخة الجديدة وبعد الإزالة."
    ],
    [
     "نسيان تنظيف المستمع؟",
     [
      "خطأ",
      "تسريب وتكرار تنفيذ",
      "مفيش أثر"
     ],
     1,
     "المستمع بيتكرر مع كل تشغيل."
    ]
   ],
   "progressKey": "react-v1/effect-cleanup"
  },
  {
   "title": "جلب بيانات في التأثير",
   "goal": "تحمّل بيانات وتعرضها من غير تعارض.",
   "outcome": "قائمة بيانات محملة من الشبكة.",
   "sections": [
    [
     "النمط",
     "حالة للبيانات وحالة للتحميل وحالة للخطأ، وتأثير بيجلب مرة واحدة. كل الحالات بتتعرض في الشكل. النمط ده أساس كل شاشة بيانات."
    ],
    [
     "الحماية",
     "لو المكوّن اتشال قبل ما الرد يوصل، التحديث بيحصل على مكوّن مش موجود. حل بسيط: متغير `alive` بيتظبط في التنظيف. الحماية دي بتمنع تحذيرات وأخطاء."
    ],
    [
     "الاعتماديات",
     "لو الجلب بيعتمد على باراميتر، حطه في المصفوفة. كل تغيير بيجلب من جديد. وتأكد إن التنظيف بيلغي الطلب القديم عشان النتيجة القديمة ما تغلبش الجديدة."
    ],
    [
     "الشكل",
     "اعرض التحميل والخطأ والقائمة. البيانات الجاية غير موثوقة، فافحص إنها مصفوفة واستخدم قيم افتراضية. الشاشة لازم تشتغل لو الرد ناقص."
    ]
   ],
   "code": "function Users() {\n  const [state, setState] = React.useState({ status: \"loading\", items: [], error: null });\n\n  React.useEffect(() => {\n    let alive = true;\n    (async () => {\n      try {\n        const res = await fetch(\"https://jsonplaceholder.typicode.com/users\");\n        if (!res.ok) throw new Error(\"HTTP \" + res.status);\n        const data = await res.json();\n        if (alive) setState({ status: \"ready\", items: Array.isArray(data) ? data : [], error: null });\n      } catch (e) {\n        if (alive) setState({ status: \"error\", items: [], error: e.message });\n      }\n    })();\n    return () => { alive = false; };\n  }, []);\n\n  if (state.status === \"loading\") return html`<p>جاري التحميل...</p>`;\n  if (state.status === \"error\") return html`<p style=${{ color: \"#b91c1c\" }}>فشل: ${state.error}</p>`;\n  return html`<ul>${state.items.slice(0, 3).map(u => html`<li key=${u.id}>${u.name}</li>`)}</ul>`;\n}\n\nmount(html`<${Users} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف زرار إعادة محاولة.",
     "hint": "عدّاد في الاعتماديات.",
     "solution": "const [n, setN] = React.useState(0);\nReact.useEffect(() => { /* جلب */ }, [n]);\n// <button onClick={() => setN(x => x + 1)}>إعادة</button>",
     "criteria": "الضغط بيعيد الجلب."
    },
    {
     "prompt": "ألغِ الطلب عند الإزالة باستخدام AbortController.",
     "hint": "signal + abort في التنظيف.",
     "solution": "const c = new AbortController();\nfetch(url, { signal: c.signal });\nreturn () => c.abort();",
     "criteria": "مفيش تحديث بعد الإزالة."
    }
   ],
   "checks": [
    "أعرض التحميل والخطأ.",
    "أنظف الطلب."
   ],
   "questions": [
    [
     "التحديث بعد إزالة المكوّن؟",
     [
      "مشكلة لازم تتجنب",
      "أسرع",
      "مطلوب"
     ],
     0,
     "بيسبب تحذيرات وأخطاء."
    ],
    [
     "البيانات الجاية من الشبكة؟",
     [
      "موثوقة",
      "مصفوفة دايmًا",
      "تحتاج فحص"
     ],
     2,
     "الشكل مش مضمون."
    ]
   ],
   "progressKey": "react-v1/effect-fetch"
  },
  {
   "title": "حالات التحميل والخطأ",
   "goal": "تبني واجهة كاملة لكل حالة بيانات.",
   "outcome": "شاشة بتعرض تحميل وفشل وفراغ ونتائج.",
   "sections": [
    [
     "حالة موحدة",
     "كائن واحد فيه status وitems وerror أبسط من تلات متغيرات، وبيمنع حالات متناقضة زي تحميل وفشل في نفس الوقت. الحالة الواحدة بتقلل الاحتمالات."
    ],
    [
     "الحالات الأربعة",
     "loading وerror وempty وready. كل واحدة ليها شكل. الفراغ مش خطأ، ومحتاج رسالة مختلفة. الرسائل دي هي اللي بتخلي الشاشة مفهومة."
    ],
    [
     "إعادة المحاولة",
     "زرار بيظهر في حالة الفشل بس، وبيعيد الجلب. لو الزرار ظاهر دايmًا، المستخدم بيضغطه بدون داعي. الظهور حسب الحالة جزء من التصميم."
    ],
    [
     "الاختبار",
     "جرّب كل حالة: شبكة سريعة، شبكة فاشلة، رد فاضي. الاختبار ده بيكشف حالات مش بتبان في المسار السعيد، وهي اللي بتوقع التطبيقات."
    ]
   ],
   "code": "function useItems(url) {\n  const [state, setState] = React.useState({ status: \"loading\", items: [], error: null });\n  const [tick, setTick] = React.useState(0);\n\n  React.useEffect(() => {\n    let alive = true;\n    setState(s => ({ ...s, status: \"loading\", error: null }));\n    (async () => {\n      try {\n        const res = await fetch(url);\n        if (!res.ok) throw new Error(\"HTTP \" + res.status);\n        const data = await res.json();\n        if (!alive) return;\n        setState({ status: data.length ? \"ready\" : \"empty\", items: data, error: null });\n      } catch (e) {\n        if (alive) setState({ status: \"error\", items: [], error: e.message });\n      }\n    })();\n    return () => { alive = false; };\n  }, [url, tick]);\n\n  return { ...state, retry: () => setTick(t => t + 1) };\n}\n\nfunction App() {\n  const s = useItems(\"https://jsonplaceholder.typicode.com/posts?_limit=2\");\n  if (s.status === \"loading\") return html`<p>جاري التحميل...</p>`;\n  if (s.status === \"error\") return html`<div><p>فشل: ${s.error}</p><button onClick=${s.retry}>إعادة</button></div>`;\n  if (s.status === \"empty\") return html`<p>مفيش بيانات</p>`;\n  return html`<ul>${s.items.map(i => html`<li key=${i.id}>${i.title.slice(0, 30)}</li>`)}</ul>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف حالة فراغ للرد الفاضي.",
     "hint": "افحص length قبل ready.",
     "solution": "setState({ status: data.length ? \"ready\" : \"empty\", items: data, error: null });",
     "criteria": "الرسالة بتظهر بدل قائمة فاضية."
    },
    {
     "prompt": "اختبار: اكسر الرابط وشوف حالة الفشل.",
     "hint": "غيّر الـurl.",
     "solution": "useItems(\"https://jsonplaceholder.typicode.com/nope\");",
     "criteria": "رسالة الفشل وزرار الإعادة ظاهرين."
    }
   ],
   "checks": [
    "أستخدم حالة موحدة.",
    "أعرض الأربع حالات."
   ],
   "questions": [
    [
     "تلات متغيرات منفصلة للتحميل والخطأ؟",
     [
      "أسرع",
      "ممكن تتناقض",
      "أفضل"
     ],
     1,
     "حالة واحدة أوضح."
    ],
    [
     "الرد الفاضي؟",
     [
      "تحميل",
      "خطأ",
      "حالة فراغ برسالة"
     ],
     2,
     "مش خطأ، لكن محتاج رسالة."
    ]
   ],
   "progressKey": "react-v1/loading-states"
  },
  {
   "title": "إلغاء الطلبات في React",
   "goal": "تلغي الطلب القديم لما المدخل يتغير.",
   "outcome": "بحث بيعرض نتيجة آخر كلمة بس.",
   "sections": [
    [
     "المشكلة",
     "كل حرف بيطلع طلب، والردود ممكن توصل بترتيب مختلف. النتيجة القديمة ممكن تغلب الجديدة، والمستخدم يشوف نتيجة مش مطابقة للنص."
    ],
    [
     "الحل",
     "AbortController في التأثير، وإلغاء في التنظيف. مع كل تغيير، القديم بيتلغي والجديد بيبدأ. الضمان ده بيخلي آخر مدخل هو الظاهر."
    ],
    [
     "الخطأ المتوقع",
     "الطلب الملغي بيرمي AbortError. لازم تتجاهله ومتعرضهوش كخطأ للمستخدم. الفحص على اسم الخطأ بسيط وكافي."
    ],
    [
     "التأخير",
     "مع الإلغاء، debounce لسه مفيد لتقليل عدد الطلبات. الاتنين مش بديلين لبعض: الإلغاء بيمنع التعارض، والتأخير بيقلل الحمل."
    ]
   ],
   "code": "function Search() {\n  const [q, setQ] = React.useState(\"react\");\n  const [state, setState] = React.useState({ status: \"idle\", items: [], error: null });\n\n  React.useEffect(() => {\n    if (!q.trim()) { setState({ status: \"idle\", items: [], error: null }); return; }\n    const c = new AbortController();\n    setState(s => ({ ...s, status: \"loading\" }));\n    (async () => {\n      try {\n        const res = await fetch(\"https://jsonplaceholder.typicode.com/posts?q=\" + encodeURIComponent(q), { signal: c.signal });\n        const data = await res.json();\n        setState({ status: \"ready\", items: data.slice(0, 3), error: null });\n      } catch (e) {\n        if (e.name === \"AbortError\") return;\n        setState({ status: \"error\", items: [], error: e.message });\n      }\n    })();\n    return () => c.abort();\n  }, [q]);\n\n  return html`<div>\n    <input value=${q} onChange=${e => setQ(e.target.value)} aria-label=\"بحث\" />\n    ${state.status === \"loading\" ? html`<p>بندور...</p>` : null}\n    ${state.status === \"error\" ? html`<p>فشل: ${state.error}</p>` : null}\n    <ul>${state.items.map(i => html`<li key=${i.id}>${i.title.slice(0, 28)}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${Search} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "تجاهل AbortError في المعالجة.",
     "hint": "فحص e.name.",
     "solution": "catch (e) { if (e.name === \"AbortError\") return; }",
     "criteria": "الإلغاء مش بيظهر كخطأ."
    },
    {
     "prompt": "أضف تأخير 300ms قبل الطلب.",
     "hint": "setTimeout مع تنظيف.",
     "solution": "const id = setTimeout(run, 300);\nreturn () => { clearTimeout(id); c.abort(); };",
     "criteria": "طلب واحد بعد توقف الكتابة."
    }
   ],
   "checks": [
    "ألغي في التنظيف.",
    "أتجاهل AbortError."
   ],
   "questions": [
    [
     "رد قديم وصل بعد الجديد؟",
     [
      "أسرع",
      "بيعرض بيانات غلط",
      "مفيش مشكلة"
     ],
     1,
     "لازم إلغاء أو تمييز."
    ],
    [
     "الإلغاء بديل عن debounce؟",
     [
      "العكس",
      "لأ، لكل واحد غرض",
      "أيوه"
     ],
     1,
     "الإلغاء للتعارض، والتأخير للحمل."
    ]
   ],
   "progressKey": "react-v1/abort-effect"
  },
  {
   "title": "useRef: الوصول للعناصر",
   "goal": "توصل لعنصر DOM من غير حالة.",
   "outcome": "زرار بيركز على حقل بعد الضغط.",
   "sections": [
    [
     "الاستخدام",
     "`const ref = React.useRef(null)` ثم `ref=${inputRef}` على العنصر. القيمة بتوصل في `ref.current` بعد الرسم. التغيير مش بيعيد الرسم، وده الفرق عن useState."
    ],
    [
     "التفاعل",
     "focus وselect وscrollIntoView أمثلة عملية. الوصول المباشر للـDOM مقبول لما تكون العملية مش قابلة للتعبير بالشكل، زي التركيز."
    ],
    [
     "الوقت",
     "`ref.current` بيكون null قبل أول رسم. متقراهوش في جسم المكوّن، استخدمه في حدث أو تأثير. القراءة المبكرة سبب شائع لخطأ null."
    ],
    [
     "البدائل",
     "قبل ما تستخدم ref، فكر: هل الحالة تكفي؟ التركيز والقياس والتمرير هي الحالات الطبيعية للـref. غير كده، غالبًا فيه حل أنضف."
    ]
   ],
   "code": "function Form() {\n  const inputRef = React.useRef(null);\n  const [items, setItems] = React.useState([]);\n\n  function focusInput() {\n    inputRef.current?.focus();\n  }\n\n  return html`<div>\n    <input ref=${inputRef} placeholder=\"مهمة\" aria-label=\"مهمة\" />\n    <button onClick=${focusInput}>ركّز على الحقل</button>\n    <button onClick=${() => { setItems(l => [...l, \"مهمة\"]); setTimeout(focusInput, 0); }}>إضافة + تركيز</button>\n    <p>${items.length} عنصر</p>\n  </div>`;\n}\n\nmount(html`<${Form} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "حدد نص الحقل عند التركيز.",
     "hint": "select().",
     "solution": "inputRef.current?.select();",
     "criteria": "النص بيتحدد بعد التركيز."
    },
    {
     "prompt": "مرر لعنصر في نهاية القائمة.",
     "hint": "scrollIntoView.",
     "solution": "endRef.current?.scrollIntoView({ behavior: \"smooth\" });",
     "criteria": "الصفحة بتتمرر للنهاية."
    }
   ],
   "checks": [
    "أستخدم ref للعنصر.",
    "أقرا current بعد الرسم."
   ],
   "questions": [
    [
     "تغيير ref.current بيعيد الرسم؟",
     [
      "أيوه",
      "لأ",
      "أحيانًا"
     ],
     1,
     "ده الفرق الأساسي عن useState."
    ],
    [
     "ref.current قبل أول رسم؟",
     [
      "undefined",
      "null",
      "العنصر"
     ],
     1,
     "بيتحدد بعد التركيب."
    ]
   ],
   "progressKey": "react-v1/use-ref-dom"
  },
  {
   "title": "useRef: قيمة ثابتة",
   "goal": "تحفظ قيمة بين الرسومات من غير رسم جديد.",
   "outcome": "عدّاد رسومات وعدّاد ضغطات مستقلين.",
   "sections": [
    [
     "الفرق",
     "useState بيعيد الرسم، وuseRef بيحتفظ بالقيمة بهدوء. لما تحتاج تخزن قيمة للاستخدام الداخلي بس، الـref أنسب وبيوفر رسومات."
    ],
    [
     "الاستخدامات",
     "معرّف مؤقت، قيمة سابقة، عدّاد محاولات، أو الإشارة إن تأثير اشتغل. كلها قيم مش بتظهر في الشكل، فمش محتاجة حالة."
    ],
    [
     "الحالة السابقة",
     "تقدر تخزن القيمة السابقة في ref جوه تأثير. النمط ده مفيد للمقارنة وللحركات. الحالة السابقة مش جزء من الشكل الحالي، فمش محتاجة useState."
    ],
    [
     "الحدود",
     "لو القيمة بتأثر على الشكل، لازم تكون حالة. استخدام ref لقيمة معروضة بيخلي الواجهة ما تتحدثش، وده خطأ صامت ومحير."
    ]
   ],
   "code": "function Panel() {\n  const [n, setN] = React.useState(0);\n  const renders = React.useRef(0);\n  const prev = React.useRef(null);\n  renders.current++;\n\n  React.useEffect(() => {\n    prev.current = n;\n  }, [n]);\n\n  return html`<div>\n    <p>القيمة: ${n}</p>\n    <p>القيمة السابقة: ${prev.current === null ? \"—\" : prev.current}</p>\n    <p>عدد الرسومات: ${renders.current}</p>\n    <button onClick=${() => setN(x => x + 1)}>زيادة</button>\n  </div>`;\n}\n\nmount(html`<${Panel} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "احفظ عدد الضغطات في ref واطبعه في الكونسول.",
     "hint": "ref.current++ في المعالج.",
     "solution": "const clicks = React.useRef(0);\nconst onClick = () => { clicks.current++; console.log(clicks.current); };",
     "criteria": "العدد بيزيد بدون رسم زيادة."
    },
    {
     "prompt": "اشرح إمتى تختار ref بدل state.",
     "hint": "القيمة مش في الشكل.",
     "solution": "// ref للقيم الداخلية، state لأي حاجة معروضة",
     "criteria": "الشرح بيوضح الفرق."
    }
   ],
   "checks": [
    "أستخدم ref للقيم غير المعروضة.",
    "أعرف إنه مش بيعيد الرسم."
   ],
   "questions": [
    [
     "قيمة بتظهر في الشكل ومخزنة في ref؟",
     [
      "شغال",
      "الواجهة مش هتتحدث",
      "أسرع"
     ],
     1,
     "لازم تكون حالة."
    ],
    [
     "عدد الرسومات مكانه؟",
     [
      "state",
      "ref",
      "props"
     ],
     1,
     "قيمة داخلية مش معروضة."
    ]
   ],
   "progressKey": "react-v1/use-ref-value"
  },
  {
   "title": "useReducer: مقدمة",
   "goal": "تدير حالة معقدة بأفعال واضحة.",
   "outcome": "عدّاد بأفعال زيادة ونقص وتصفير.",
   "sections": [
    [
     "الصيغة",
     "`const [state, dispatch] = React.useReducer(reducer, initial)`. الـreducer دالة نقية `(state, action) => newState`. بتنادي `dispatch({ type: «inc» })` بدل ما تحسب التحديث في الحدث."
    ],
    [
     "ليه",
     "لما الحالة فيها حقول مترابطة أو تحديثات كتير، الأفعال بتوضح النية. الـreducer دالة نقية، فتقدر تختبرها لوحدها بدون واجهة."
    ],
    [
     "الاختبار",
     "تقدر تختبر الـreducer مباشرة: مرر حالة وفعل، وقارن الناتج. ده أسهل بكتير من اختبار مكوّن كامل. المكسب ده لوحده سبب كافي للاستخدام في المنطق المعقد."
    ],
    [
     "مقابل useState",
     "استخدم useState لو الحالة قيمة واحدة أو اتنين. useReducer لما الحقول مترابطة أو المنطق بيتكرر. القاعدة: البساطة أولًا، والقرار بيرجع للمنطق مش للذوق."
    ]
   ],
   "code": "function reducer(state, action) {\n  switch (action.type) {\n    case \"inc\": return { ...state, n: state.n + 1 };\n    case \"dec\": return { ...state, n: state.n - 1 };\n    case \"reset\": return { ...state, n: 0 };\n    case \"step\": return { ...state, step: Number(action.value) || 1 };\n    default: return state;\n  }\n}\n\nfunction App() {\n  const [state, dispatch] = React.useReducer(reducer, { n: 0, step: 1 });\n\n  return html`<div>\n    <p>القيمة: ${state.n}</p>\n    <button onClick=${() => dispatch({ type: \"inc\" })}>+1</button>\n    <button onClick=${() => dispatch({ type: \"dec\" })}>-1</button>\n    <button onClick=${() => dispatch({ type: \"reset\" })}>تصفير</button>\n    <input value=${state.step} onChange=${e => dispatch({ type: \"step\", value: e.target.value })} style=${{ width: \"60px\" }} aria-label=\"خطوة\" />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف فعل set بيحدد القيمة.",
     "hint": "case جديد.",
     "solution": "case \"set\": return { ...state, n: Number(action.value) || 0 };",
     "criteria": "الفعل بيشتغل من زرار أو حقل."
    },
    {
     "prompt": "اختبر الـreducer بدون واجهة.",
     "hint": "استدعِ الدالة مباشرة.",
     "solution": "console.log(reducer({ n: 0 }, { type: \"inc\" }));",
     "criteria": "النتيجة { n: 1 }."
    }
   ],
   "checks": [
    "أستخدم reducer نقي.",
    "أرسل أفعال بمعنى."
   ],
   "questions": [
    [
     "الـreducer لازم يكون؟",
     [
      "بيعدل الحالة مباشرة",
      "نقي بلا آثار",
      "async"
     ],
     1,
     "النقاء بيسهل الاختبار."
    ],
    [
     "useReducer أفضل إمتى؟",
     [
      "دايmًا",
      "قيمة واحدة",
      "حقول مترابطة وتحديثات كتير"
     ],
     2,
     "لما المنطق يستحق التنظيم."
    ]
   ],
   "progressKey": "react-v1/use-reducer"
  },
  {
   "title": "أفعال الـreducer المتقدمة",
   "goal": "تدير قائمة كاملة بأفعال في reducer.",
   "outcome": "قائمة مهام بإضافة وتبديل وحذف عبر dispatch.",
   "sections": [
    [
     "الشكل",
     "الفعل فيه type وpayload. الـreducer بيرجع حالة جديدة، ومبيعدلش القديمة. القاعدة دي نفس قاعدة useState، بس المنطق مجتمع في مكان واحد."
    ],
    [
     "التبديل",
     "map مع نسخة للعنصر المطابق. الحذف بـfilter. الإضافة بـspread. الأفعال بتبقى قصيرة لأن المنطق في الـreducer."
    ],
    [
     "التحقق",
     "الـreducer بيتحقق من الفعل: نوع معروف، وقيمة صالحة. لو الفعل مش معروف، بيرجع الحالة زي ما هي. الحماية دي بتمنع أخطاء صامتة."
    ],
    [
     "الاختبار",
     "اختبارات الـreducer بتغطي كل فعل وحالة حدية: قائمة فاضية، معرّف مش موجود. الأخطاء هنا بتظهر قبل ما توصل للواجهة، وده مكسب كبير."
    ]
   ],
   "code": "const init = { items: [], error: \"\" };\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"add\": {\n      const title = String(action.title || \"\").trim();\n      if (!title) return { ...state, error: \"العنوان مطلوب\" };\n      return { items: [...state.items, { id: Date.now(), title, done: false }], error: \"\" };\n    }\n    case \"toggle\":\n      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, done: !i.done } : i) };\n    case \"remove\":\n      return { ...state, items: state.items.filter(i => i.id !== action.id) };\n    case \"clearDone\":\n      return { ...state, items: state.items.filter(i => !i.done) };\n    default:\n      return state;\n  }\n}\n\nfunction App() {\n  const [state, dispatch] = React.useReducer(reducer, init);\n  const [title, setTitle] = React.useState(\"\");\n\n  return html`<div>\n    <input value=${title} onChange=${e => setTitle(e.target.value)} aria-label=\"مهمة\" />\n    <button onClick=${() => { dispatch({ type: \"add\", title }); setTitle(\"\"); }}>إضافة</button>\n    <button onClick=${() => dispatch({ type: \"clearDone\" })}>مسح المنجز</button>\n    ${state.error ? html`<p style=${{ color: \"#b91c1c\", fontSize: \"13px\" }}>${state.error}</p>` : null}\n    <ul>${state.items.map(i => html`<li key=${i.id}>\n      <button onClick=${() => dispatch({ type: \"toggle\", id: i.id })}>${i.done ? \"✓\" : \"•\"}</button>\n      ${i.title}\n      <button onClick=${() => dispatch({ type: \"remove\", id: i.id })}>حذف</button>\n    </li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف فعل تعديل عنوان.",
     "hint": "map مع نسخة.",
     "solution": "case \"rename\": return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, title: action.title } : i) };",
     "criteria": "التعديل بيشتغل ويحفظ الباقي."
    },
    {
     "prompt": "امنع تكرار العنوان.",
     "hint": "فحص some جوه الـreducer.",
     "solution": "if (state.items.some(i => i.title === title)) return { ...state, error: \"مكرر\" };",
     "criteria": "التكرار بيترفض برسالة."
    }
   ],
   "checks": [
    "أرجع حالة جديدة دايmًا.",
    "أتحقق من الفعل."
   ],
   "questions": [
    [
     "فعل غير معروف؟",
     [
      "نمسح الحالة",
      "خطأ",
      "نرجع الحالة كما هي"
     ],
     2,
     "الحماية الافتراضية."
    ],
    [
     "الـreducer بيعدل الحالة مباشرة؟",
     [
      "ممنوع",
      "مسموح",
      "لو صغيرة"
     ],
     0,
     "لازم نسخة جديدة."
    ]
   ],
   "progressKey": "react-v1/reducer-actions"
  },
  {
   "title": "useMemo: حساب محفوظ",
   "goal": "تتجنب حساب تقيل مع كل رسم.",
   "outcome": "فلترة قائمة كبيرة بتشتغل عند تغير المدخل بس.",
   "sections": [
    [
     "الصيغة",
     "`const v = React.useMemo(() => heavy(a), [a])`. الحساب بيتنفذ لما a تتغير، وغير كده بيرجع القيمة المحفوظة. نفس فكرة الذاكرة المؤقتة في دالة."
    ],
    [
     "إمتى",
     "لما الحساب تقيل فعليًا أو النتيجة بتتمرر لمكوّن محفوظ. لو الحساب رخيص، الذاكرة المؤقتة بتزود تعقيد بدون فايدة. القياس هو الحكم."
    ],
    [
     "الاعتماديات",
     "نفس قاعدة التأثيرات: كل قيمة مستخدمة لازم تكون في المصفوفة. النسيان بيدي نتيجة قديمة، وده أسوأ من البطء."
    ],
    [
     "البديل",
     "كثير من الحالات مش محتاجة useMemo أصلًا. الحساب بيبقى سريع، والذاكرة المؤقتة بتحجز ذاكرة وتعقيد. استخدمها لما تلاقي مشكلة حقيقية."
    ]
   ],
   "code": "function App() {\n  const [q, setQ] = React.useState(\"\");\n  const [tick, setTick] = React.useState(0);\n  const all = React.useMemo(() => Array.from({ length: 2000 }, (_, i) => \"عنصر \" + i), []);\n\n  const filtered = React.useMemo(() => {\n    console.log(\"بنفلتر...\");\n    return all.filter(x => x.includes(q.trim()));\n  }, [all, q]);\n\n  return html`<div>\n    <input value=${q} onChange=${e => setQ(e.target.value)} aria-label=\"بحث\" />\n    <button onClick=${() => setTick(t => t + 1)}>رسم بدون تغيير البحث (${tick})</button>\n    <p>نتائج: ${filtered.length}</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "احفظ ترتيب قائمة بـuseMemo.",
     "hint": "sort جوه useMemo.",
     "solution": "const sorted = React.useMemo(() => [...items].sort((a, b) => a - b), [items]);",
     "criteria": "الترتيب بيتحسب عند تغير القائمة بس."
    },
    {
     "prompt": "احذف useMemo من حساب بسيط وقارن.",
     "hint": "الفرق في التعقيد مش الأداء.",
     "solution": "// للجمع البسيط: const total = items.reduce(...) مباشرة",
     "criteria": "الكود أبسط ونفس النتيجة."
    }
   ],
   "checks": [
    "أستخدم useMemo للحساب التقيل.",
    "أراجع الاعتماديات."
   ],
   "questions": [
    [
     "useMemo بتمنع الرسم؟",
     [
      "لأ، بتحفظ حساب",
      "أيوه",
      "أحيانًا"
     ],
     0,
     "الرسم بيحصل، الحساب بيتوفّر."
    ],
    [
     "حساب رخيص في useMemo؟",
     [
      "مطلوب",
      "تعقيد بلا فايدة",
      "أسرع دايmًا"
     ],
     1,
     "القياس قبل التحسين."
    ]
   ],
   "progressKey": "react-v1/use-memo"
  },
  {
   "title": "useCallback والدوال الثابتة",
   "goal": "تحفظ مرجع دالة بين الرسومات.",
   "outcome": "دالة بتتمرر لمكوّن محفوظ بدون رسم زيادة.",
   "sections": [
    [
     "المشكلة",
     "كل رسم بينشئ دوال جديدة، فالمرجع بيتغير. لو المكوّن الابن محفوظ بـmemo، بيتعاد رسمه لأن الـprop اتغير، حتى لو السلوك نفسه."
    ],
    [
     "الحل",
     "`React.useCallback(fn, [deps])` بترجع نفس الدالة طول ما الاعتماديات زي ما هي. النتيجة إن مرجع الـprop ثابت، والحفظ بيشتغل."
    ],
    [
     "الشرط",
     "useCallback مفيدة مع memo أو مع دالة في مصفوفة اعتماديات تأثير. لو مفيش حد بيعتمد على المرجع، ملهاش فايدة. القاعدة دي بتمنع استخدامها كعادة."
    ],
    [
     "الحذر",
     "نسيان اعتمادية بيدي دالة بتشوف قيم قديمة. ده أخطر من عدم استخدام useCallback، لأنه بيدي نتائج غلط مش بس بطء."
    ]
   ],
   "code": "const Row = React.memo(function Row({ item, onToggle }) {\n  console.log(\"رسم صف\", item.id);\n  return html`<li>\n    <button onClick=${() => onToggle(item.id)}>${item.done ? \"✓\" : \"•\"}</button>\n    ${item.title}\n  </li>`;\n});\n\nfunction App() {\n  const [items, setItems] = React.useState([\n    { id: 1, title: \"قراءة\", done: false },\n    { id: 2, title: \"تمرين\", done: false }\n  ]);\n  const [other, setOther] = React.useState(0);\n\n  const onToggle = React.useCallback(id => {\n    setItems(list => list.map(i => i.id === id ? { ...i, done: !i.done } : i));\n  }, []);\n\n  return html`<div>\n    <button onClick=${() => setOther(o => o + 1)}>رسم الأب (${other})</button>\n    <ul>${items.map(i => html`<${Row} key=${i.id} item=${i} onToggle=${onToggle} />`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "شيل useCallback وشوف الفرق في الكونسول.",
     "hint": "دالة عادية.",
     "solution": "const onToggle = id => setItems(...);",
     "criteria": "الصفوف بتترسم مع كل رسم للأب."
    },
    {
     "prompt": "استخدم useCallback في مصفوفة اعتماديات تأثير.",
     "hint": "الدالة في المصفوفة.",
     "solution": "React.useEffect(() => { load(onToggle); }, [onToggle]);",
     "criteria": "التأثير مش بيتكرر بلا داعي."
    }
   ],
   "checks": [
    "أستخدم useCallback مع memo.",
    "أراجع الاعتماديات."
   ],
   "questions": [
    [
     "useCallback بتمنع الرسم؟",
     [
      "لأ، بتحفظ مرجع الدالة",
      "أيوه",
      "أحيانًا"
     ],
     0,
     "المكسب في ثبات المرجع."
    ],
    [
     "useCallback بدون memo؟",
     [
      "غالبًا بلا فايدة",
      "مفيدة دايmًا",
      "خطأ"
     ],
     0,
     "محتاجة مستهلك للمرجع."
    ]
   ],
   "progressKey": "react-v1/use-callback"
  },
  {
   "title": "custom hooks: دوال منطق قابلة لإعادة الاستخدام",
   "goal": "تستخرج منطق متكرر في hook خاص.",
   "outcome": "hook للعدّاد بيستخدمه مكوّنين.",
   "sections": [
    [
     "الفكرة",
     "الـhook دالة اسمها بيبدأ بـuse، وبتستخدم hooks جواها. بترجع قيم ودوال، والمكوّن بيستهلكها. ده الطريق الرسمي لمشاركة المنطق بين مكوّنات مختلفة."
    ],
    [
     "الاسم",
     "البداية بـuse مش شكلية: React بيعتمد عليها في قواعد النداء. الاسم كمان بيوضح للمراجع إن الدالة فيها حالة. سمّي بالوظيفة: useToggle, useFetch, useLocalStorage."
    ],
    [
     "المكسب",
     "المنطق بيتكتب مرة واحدة، والاختبار بيبقى أسهل، والمكوّن بيرجع للعرض. المكوّن اللي فيه منطق كتير بيصعب قراءته وتغييره."
    ],
    [
     "الحدود",
     "الـhook مش بيشارك الحالة بين المكوّنات، كل استخدام ليه حالة مستقلة. لو محتاج مشاركة فعلية، الحالة تترفع أو تستخدم Context."
    ]
   ],
   "code": "function useCounter(start = 0, step = 1) {\n  const [n, setN] = React.useState(start);\n  const inc = React.useCallback(() => setN(x => x + step), [step]);\n  const dec = React.useCallback(() => setN(x => x - step), [step]);\n  const reset = React.useCallback(() => setN(start), [start]);\n  return { n, inc, dec, reset };\n}\n\nfunction Badge({ label }) {\n  const c = useCounter(0, 5);\n  return html`<div>\n    <strong>${label}: ${c.n}</strong>\n    <button onClick=${c.inc}>+5</button>\n    <button onClick=${c.reset}>تصفير</button>\n  </div>`;\n}\n\nfunction App() {\n  const c = useCounter(10);\n  return html`<div>\n    <p>العدّاد: ${c.n}</p>\n    <button onClick=${c.inc}>+1</button>\n    <button onClick=${c.dec}>-1</button>\n    <${Badge} label=\"منفصل\" />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اعمل hook اسمه useToggle بيرجع قيمة ودالة تبديل.",
     "hint": "useState + useCallback.",
     "solution": "function useToggle(init = false) {\n  const [on, setOn] = React.useState(init);\n  return [on, () => setOn(v => !v)];\n}",
     "criteria": "المكوّن بيستخدمه ويشتغل."
    },
    {
     "prompt": "أضف خطوة للعدّاد في hook واستخدمها.",
     "hint": "معامل step.",
     "solution": "useCounter(0, 5)",
     "criteria": "الزيادة بتبقى 5."
    }
   ],
   "checks": [
    "أسمي الـhook بـuse.",
    "أرجع قيم ودوال."
   ],
   "questions": [
    [
     "custom hook بيشارك الحالة بين مكوّنين؟",
     [
      "لأ، كل استخدام مستقل",
      "لو useState",
      "أيوه"
     ],
     0,
     "المشاركة تحتاج رفع أو Context."
    ],
    [
     "اسم الـhook لازم يبدأ بـ؟",
     [
      "use",
      "hook",
      "get"
     ],
     0,
     "قاعدة React الأساسية."
    ]
   ],
   "progressKey": "react-v1/custom-hooks"
  },
  {
   "title": "Context: مقدمة",
   "goal": "تمرر قيمة لشجرة كاملة بدون وسيط.",
   "outcome": "مكوّن عميق بيقرا قيمة من الأعلى.",
   "sections": [
    [
     "المشكلة",
     "تمرير prop عبر خمس مستويات لمكوّن واحد بيخلي المكوّنات الوسطى تعرف حاجات مش بتستخدمها. ده بيصعّب التعديل ويشتت القراءة."
    ],
    [
     "الحل",
     "`React.createContext(default)` بيعمل قناة، و`Provider` بيحط القيمة، و`useContext` بيقراها من أي مستوى تحته. الوسيط اتشال."
    ],
    [
     "الاستخدام",
     "الثيم، اللغة، المستخدم الحالي، أو حالة عامة للتطبيق. متستخدمهوش لكل حاجة: القيم المحلية تفضل props. Context للحاجات اللي بتخص الشجرة كلها."
    ],
    [
     "الأداء",
     "أي تغيير في قيمة الـProvider بيعيد رسم كل المستهلكين. لو القيمة كائن جديد كل رسم، ده بيحصل كثير. الحل: قيمة ثابتة أو تقسيم القنوات."
    ]
   ],
   "code": "const ThemeContext = React.createContext(\"light\");\n\nfunction ThemedButton() {\n  const theme = React.useContext(ThemeContext);\n  const style = theme === \"dark\"\n    ? { background: \"#111\", color: \"#fff\", padding: \"6px 10px\", border: \"0\" }\n    : { background: \"#eee\", color: \"#111\", padding: \"6px 10px\", border: \"0\" };\n  return html`<button style=${style}>زرار ${theme}</button>`;\n}\n\nfunction Deep() {\n  return html`<div><p>مستوى عميق</p><${ThemedButton} /></div>`;\n}\n\nfunction App() {\n  const [theme, setTheme] = React.useState(\"light\");\n  return html`<div>\n    <button onClick=${() => setTheme(t => t === \"light\" ? \"dark\" : \"light\")}>تبديل الثيم</button>\n    <${ThemeContext.Provider} value=${theme}>\n      <${Deep} />\n    <//>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف قناة للغة واقراها في مكوّن عميق.",
     "hint": "createContext + useContext.",
     "solution": "const LangContext = React.createContext(\"ar\");\nconst lang = React.useContext(LangContext);",
     "criteria": "القيمة بتوصل بدون props."
    },
    {
     "prompt": "استخدم Context في مكوّن وسيط بدون تمرير props.",
     "hint": "الوسيط مش محتاج يعرف.",
     "solution": "function Mid() { return html`<${Deep} />`; }",
     "criteria": "القيمة بتوصل للمكوّن الأخير."
    }
   ],
   "checks": [
    "أستخدم Context للقيم العامة.",
    "أعرف أثر تغيير القيمة."
   ],
   "questions": [
    [
     "Context بديل عن كل props؟",
     [
      "للحالة المحلية",
      "لأ، للقيم العامة",
      "أيوه"
     ],
     1,
     "المحلي يفضل props."
    ],
    [
     "تغيير قيمة Provider؟",
     [
      "مفيش أثر",
      "بيعيد رسم المستهلكين",
      "بيكسر"
     ],
     1,
     "كل المستهلكين بيتحدثوا."
    ]
   ],
   "progressKey": "react-v1/context"
  },
  {
   "title": "Context مع حالة",
   "goal": "تشارك حالة ودوال عبر Context.",
   "outcome": "عدّاد عام بيتحكم فيه من أي مكوّن.",
   "sections": [
    [
     "القيمة",
     "القيمة ممكن تكون كائن فيه الحالة ودوال التعديل. كده أي مكوّن بيقرا ويعدل بدون تمرير. النمط ده شائع لحالة التطبيق العامة."
    ],
    [
     "hook مساعد",
     "`useApp()` بترجع useContext مع فحص إن القيمة موجودة. الفحص بيمنع أخطاء غامضة لما المكوّن يتحط بره الـProvider."
    ],
    [
     "الثبات",
     "لو الكائن بيتعمل جديد كل رسم، كل المستهلكين بيترسموا. استخدم useMemo للكائن ودوال useCallback للأفعال. التحسين ده بيفرق في الشجرة الكبيرة."
    ],
    [
     "الحدود",
     "Context مش مدير حالة كامل. للمنطق المعقد، useReducer جوه Provider بيدي بديل بسيط ومنظم، وده اللي هنعمله في الدرس الجاي."
    ]
   ],
   "code": "const AppContext = React.createContext(null);\n\nfunction useApp() {\n  const ctx = React.useContext(AppContext);\n  if (!ctx) throw new Error(\"useApp لازم يكون جوه Provider\");\n  return ctx;\n}\n\nfunction Child() {\n  const { count, inc } = useApp();\n  return html`<div><p>العدّاد: ${count}</p><button onClick=${inc}>+1</button></div>`;\n}\n\nfunction App() {\n  const [count, setCount] = React.useState(0);\n  const value = React.useMemo(() => ({ count, inc: () => setCount(c => c + 1) }), [count]);\n  return html`<${AppContext.Provider} value=${value}>\n    <h3>التطبيق</h3>\n    <${Child} />\n  <//>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف دالة تصفير للقيمة.",
     "hint": "reset في useMemo.",
     "solution": "const value = React.useMemo(() => ({ count, inc, reset: () => setCount(0) }), [count]);",
     "criteria": "التصفير بيشتغل من أي مكوّن."
    },
    {
     "prompt": "استخدم hook مساعد مع فحص.",
     "hint": "throw لو مفيش Provider.",
     "solution": "if (!ctx) throw new Error(\"مفيش Provider\");",
     "criteria": "رسالة واضحة عند الاستخدام الغلط."
    }
   ],
   "checks": [
    "أحفظ قيمة الـContext بـuseMemo.",
    "أفحص وجود الـProvider."
   ],
   "questions": [
    [
     "قيمة كائن جديد كل رسم؟",
     [
      "بتعيد رسم كل المستهلكين",
      "مفيش مشكلة",
      "أسرع"
     ],
     0,
     "المرجع بيتغير كل رسم."
    ],
    [
     "hook مساعد بيفحص إيه؟",
     [
      "وجود Provider",
      "الأداء",
      "نوع البيانات"
     ],
     0,
     "رسالة خطأ أوضح."
    ]
   ],
   "progressKey": "react-v1/context-state"
  },
  {
   "title": "Context مع useReducer",
   "goal": "تنظم حالة التطبيق بأفعال عامة.",
   "outcome": "قائمة مهام عامة بيستخدمها أكتر من مكوّن.",
   "sections": [
    [
     "التركيب",
     "Provider بيحتوي useReducer، وبيوزع `{ state, dispatch }`. المكوّنات بتبعت أفعال وتقرا الحالة. النمط ده بسيط وواضح لحالة تطبيق متوسطة."
    ],
    [
     "القراءة",
     "المكوّن بيقرا اللي محتاجه بس من الحالة. لو حاجة مش بتتغير كتير، ممكن تفصلها في قناة تانية لتقليل الرسومات."
    ],
    [
     "الاختبار",
     "الـreducer بيتختبر لوحده، والقنوات بتختبر بمكوّن صغير. الاختبار ده أسهل من اختبار التطبيق كامل، وبيغطي المنطق الحقيقي."
    ],
    [
     "مقابل مكتبات",
     "مكتبات إدارة الحالة بتضيف أدوات للتطبيقات الكبيرة. للتطبيق المتوسط، useReducer + Context كفاية وبدون اعتماديات. ابدأ بسيط."
    ]
   ],
   "code": "const Store = React.createContext(null);\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case \"add\": return { items: [...state.items, { id: Date.now(), title: action.title, done: false }] };\n    case \"toggle\": return { items: state.items.map(i => i.id === action.id ? { ...i, done: !i.done } : i) };\n    default: return state;\n  }\n}\n\nfunction List() {\n  const { state, dispatch } = React.useContext(Store);\n  return html`<ul>${state.items.map(i => html`<li key=${i.id}>\n    <button onClick=${() => dispatch({ type: \"toggle\", id: i.id })}>${i.done ? \"✓\" : \"•\"}</button>${i.title}\n  </li>`)}</ul>`;\n}\n\nfunction Add() {\n  const { dispatch } = React.useContext(Store);\n  const [t, setT] = React.useState(\"\");\n  return html`<form onSubmit=${e => { e.preventDefault(); if (t.trim()) { dispatch({ type: \"add\", title: t.trim() }); setT(\"\"); } }}>\n    <input value=${t} onChange=${e => setT(e.target.value)} aria-label=\"مهمة\" />\n    <button>إضافة</button>\n  </form>`;\n}\n\nfunction App() {\n  const [state, dispatch] = React.useReducer(reducer, { items: [] });\n  const value = React.useMemo(() => ({ state, dispatch }), [state]);\n  return html`<${Store.Provider} value=${value}>\n    <${Add} /><${List} />\n  <//>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف فعل حذف للتطبيق.",
     "hint": "case remove.",
     "solution": "case \"remove\": return { items: state.items.filter(i => i.id !== action.id) };",
     "criteria": "الحذف بيشتغل من أي مكوّن."
    },
    {
     "prompt": "اعرض عدد المهام في مكوّن منفصل.",
     "hint": "useContext للقراءة بس.",
     "solution": "const { state } = React.useContext(Store);\n// <p>{state.items.length}</p>",
     "criteria": "العدد بيتحدث مع الإضافة."
    }
   ],
   "checks": [
    "أوزع state وdispatch.",
    "أحفظ القيمة بـuseMemo."
   ],
   "questions": [
    [
     "Provider بيمرر إيه؟",
     [
      "الـDOM",
      "state وdispatch",
      "ملفات"
     ],
     1,
     "القيمة اللي بيتحددها."
    ],
    [
     "مكتبة حالة ضرورية؟",
     [
      "للتطبيق المتوسط",
      "لأ غالبًا",
      "دايmًا"
     ],
     1,
     "ابدأ بـuseReducer + Context."
    ]
   ],
   "progressKey": "react-v1/context-reducer"
  },
  {
   "title": "Portals: رسم خارج الشجرة",
   "goal": "تعرض نافذة فوق الصفحة من غير مشاكل ترتيب.",
   "outcome": "نافذة منبثقة بتظهر فوق المحتوى.",
   "sections": [
    [
     "الاستخدام",
     "`ReactDOM.createPortal(children, container)` بيرسم العنصر في مكان تاني في الصفحة، مع الاحتفاظ بمكانه المنطقي في الشجرة. الأحداث والـContext بتفضل شغالة."
    ],
    [
     "ليه",
     "النوافذ المنبثقة والقوائم المنسدلة بتتعرض فوق كل حاجة. لو جواها حاوية فيها overflow أو تحويل، بتتقص. الـportal بيحل المشكلة دي."
    ],
    [
     "الوصول",
     "لازم تدير التركيز: نقل التركيز للنافذة، وحبس التنقل جواها، وإرجاعه عند الإغلاق. الـportal بيسهل الشكل، لكن مسؤولية الوصول عليك."
    ],
    [
     "التنظيف",
     "لو الحاوية اتعملت في الكود، امسحها عند الإزالة. الحاويات الزايدة بتتراكم وتسبب مشاكل في الشكل بعد فترة."
    ]
   ],
   "code": "function Modal({ open, onClose, children }) {\n  if (!open) return null;\n  return ReactDOM.createPortal(\n    html`<div style=${{ position: \"fixed\", inset: \"0\", background: \"rgba(0,0,0,.45)\", display: \"flex\", alignItems: \"center\", justifyContent: \"center\", padding: \"16px\" }}>\n      <div style=${{ background: \"#fff\", borderRadius: \"10px\", padding: \"14px\", maxWidth: \"320px\", width: \"100%\" }} role=\"dialog\" aria-modal=\"true\">\n        ${children}\n        <button onClick=${onClose} style=${{ marginTop: \"8px\" }}>إغلاق</button>\n      </div>\n    </div>`,\n    document.body\n  );\n}\n\nfunction App() {\n  const [open, setOpen] = React.useState(false);\n  return html`<div>\n    <button onClick=${() => setOpen(true)}>افتح النافذة</button>\n    <p>محتوى الصفحة.</p>\n    <${Modal} open=${open} onClose=${() => setOpen(false)}>\n      <strong>نافذة منبثقة</strong>\n      <p>محتواها جوه portal.</p>\n    <//>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أغلق النافذة بمفتاح Escape.",
     "hint": "مستمع keydown في تأثير.",
     "solution": "React.useEffect(() => {\n  if (!open) return;\n  const h = e => { if (e.key === \"Escape\") onClose(); };\n  document.addEventListener(\"keydown\", h);\n  return () => document.removeEventListener(\"keydown\", h);\n}, [open, onClose]);",
     "criteria": "Escape بيقفل النافذة."
    },
    {
     "prompt": "انقل التركيز لزرار الإغلاق عند الفتح.",
     "hint": "ref + useEffect.",
     "solution": "React.useEffect(() => { if (open) btnRef.current?.focus(); }, [open]);",
     "criteria": "التركيز بينتقل."
    }
   ],
   "checks": [
    "أستخدم portal للنوافذ.",
    "أدير التركيز."
   ],
   "questions": [
    [
     "portal بيغير مكان الحدث في الشجرة؟",
     [
      "بيلغي الأحداث",
      "أيوه",
      "لأ، الشجرة المنطقية زي ما هي"
     ],
     2,
     "الـContext والأحداث بتفضل شغالة."
    ],
    [
     "ليه النافذة محتاجة portal؟",
     [
      "لتجنب القص بـoverflow",
      "للألوان",
      "للأداء"
     ],
     0,
     "الحاويات بتقص المحتوى."
    ]
   ],
   "progressKey": "react-v1/portals"
  },
  {
   "title": "Error Boundaries",
   "goal": "تمنع خطأ مكوّن من تدمير الصفحة.",
   "outcome": "خطأ في جزء بيعرض رسالة بدل شاشة بيضاء.",
   "sections": [
    [
     "الحدود",
     "الخطأ في React بيفك الشجرة كلها بدون حد. الـError Boundary مكوّن بيلتقط أخطاء الرسم في أبنائه وبيعرض بديل. من غيره، أي خطأ بيخلي الصفحة فاضية."
    ],
    [
     "الكلاس",
     "لازم يكون كلاس فيه `static getDerivedStateFromError` أو `componentDidCatch`. دي الحالة اللي الكلاسات لسه مطلوبة فيها، ومفيش بديل بالـhooks لحد الآن."
    ],
    [
     "التغطية",
     "حط حدود حوالين أجزاء مستقلة، مش حوالين التطبيق كله. الجزء الفاشل بيعرض رسالة، والباقي بيفضل شغال. الحدود العامة بتخفي الأخطاء بدل ما تعزلها."
    ],
    [
     "الحدود",
     "الحدود بتلتقط أخطاء الرسم والدورة، مش أخطاء الأحداث ولا الكود غير المتزامن. الأخطاء دي محتاجة try/catch أو معالج عام."
    ]
   ],
   "code": "class Boundary extends React.Component {\n  constructor(props) { super(props); this.state = { error: null }; }\n  static getDerivedStateFromError(error) { return { error }; }\n  componentDidCatch(error) { console.log(\"اتلقط:\", error.message); }\n  render() {\n    if (this.state.error) {\n      return html`<div style=${{ border: \"1px solid #fca5a5\", background: \"#fef2f2\", padding: \"8px\", borderRadius: \"8px\" }}>\n        <strong>الجزء ده وقع</strong>\n        <p style=${{ fontSize: \"12px\" }}>${this.state.error.message}</p>\n      </div>`;\n    }\n    return this.props.children;\n  }\n}\n\nfunction Boom() {\n  throw new Error(\"خطأ في العرض\");\n}\n\nfunction App() {\n  return html`<div>\n    <p>ده جزء سليم.</p>\n    <${Boundary}><${Boom} /><//>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"الصفحة لسه شغالة\");",
   "tasks": [
    {
     "prompt": "أضف زرار إعادة محاولة يمسح الخطأ.",
     "hint": "setState({ error: null }).",
     "solution": "html`<button onClick=${() => this.setState({ error: null })}>إعادة</button>`",
     "criteria": "الزرار بيرجع المحاولة."
    },
    {
     "prompt": "حط حدين حوالين جزئين مختلفين.",
     "hint": "استخدام متكرر للمكوّن.",
     "solution": "html`<div><${Boundary}><${A} /><//><${Boundary}><${B} /><//></div>`",
     "criteria": "فشل جزء مش بيأثر على التاني."
    }
   ],
   "checks": [
    "أستخدم كلاس للحدود.",
    "أحدد النطاق بذكاء."
   ],
   "questions": [
    [
     "Error Boundary بيلتقط أخطاء الأحداث؟",
     [
      "لو async",
      "أيوه",
      "لأ"
     ],
     2,
     "الأحداث محتاجة try/catch."
    ],
    [
     "حد واحد حوالين التطبيق كله؟",
     [
      "بيخفي الأخطاء",
      "مطلوب",
      "أفضل"
     ],
     0,
     "الأفضل حدود موزعة."
    ]
   ],
   "progressKey": "react-v1/error-boundary"
  },
  {
   "title": "lazy وSuspense",
   "goal": "تحمل جزء من الواجهة عند الحاجة.",
   "outcome": "لوحة ثقيلة بتحمل بعد ضغطة.",
   "sections": [
    [
     "lazy",
     "`React.lazy(() => import(...))` بتحمل مكوّن عند أول استخدام. في المشاريع الكبيرة ده بيقلل الحجم الأولي. في المتصفح بدون أدوات، نفس الفكرة ممكنة بدالة بترجع وعد."
    ],
    [
     "Suspense",
     "بتحط بديل أثناء التحميل: `fallback`. لما المكوّن يجهز، البديل بيتشال. النمط ده بيخلي الانتظار مرئي بدل شاشة فاضية."
    ],
    [
     "الحدود",
     "لو التحميل فشل، محتاج Error Boundary حوالين الـSuspense. الشبكة بتفشل، والمستخدم لازم يشوف رسالة وزرار إعادة."
    ],
    [
     "التقسيم",
     "قسّم عند حدود منطقية: صفحة، نافذة، جزء تقيل. التقسيم الزيادة بيزود عدد الطلبات ويبطأ التجربة. القرار بيتبع القياس."
    ]
   ],
   "code": "const Heavy = React.lazy(() => new Promise(resolve => {\n  setTimeout(() => resolve({ default: function Panel() {\n    return html`<div style=${{ padding: \"8px\", border: \"1px solid #ddd\", borderRadius: \"8px\" }}>لوحة ثقيلة اتحملت</div>`;\n  } }), 600);\n}));\n\nfunction App() {\n  const [show, setShow] = React.useState(false);\n  return html`<div>\n    <button onClick=${() => setShow(s => !s)}>${show ? \"إخفاء\" : \"تحميل اللوحة\"}</button>\n    ${show ? html`<React.Suspense fallback=${html`<p>بنجهز اللوحة...</p>`}><${Heavy} /><//>` : null}\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف بديل تحميل واضح.",
     "hint": "fallback.",
     "solution": "html`<React.Suspense fallback=${html`<p>لحظة...</p>`}><${Heavy} /><//>`",
     "criteria": "البديل بيظهر قبل التحميل."
    },
    {
     "prompt": "اشرح ليه محتاج Error Boundary مع Suspense.",
     "hint": "فشل الشبكة.",
     "solution": "// لو التحميل فشل، الحد بيعرض رسالة بدل الشاشة البيضاء",
     "criteria": "الشرح بيذكر الفشل."
    }
   ],
   "checks": [
    "أستخدم Suspense مع بديل.",
    "أضيف حد للأخطاء."
   ],
   "questions": [
    [
     "Suspense بيعمل إيه؟",
     [
      "بيسرع",
      "بيعرض بديل أثناء التحميل",
      "بيلغي الطلب"
     ],
     1,
     "الانتظار بيبقى مرئي."
    ],
    [
     "تقسيم زيادة؟",
     [
      "مطلوب",
      "بيبطأ التجربة",
      "أسرع"
     ],
     1,
     "طلبات أكتر وانتظار أكتر."
    ]
   ],
   "progressKey": "react-v1/lazy-suspense"
  },
  {
   "title": "راوتر بسيط بالـhash",
   "goal": "تنقل بين صفحات بدون مكتبة.",
   "outcome": "تلات صفحات بتتبدل حسب الرابط.",
   "sections": [
    [
     "الفكرة",
     "الرابط في المتصفح هو حالة. تقرا `location.hash` وتستمع لـhashchange، وتعرض المكوّن المناسب. النمط ده كفاية لتطبيق صغير."
    ],
    [
     "القراءة",
     "دالة بتحول الـhash لمسار ومقاطع: `#/tasks/5` بتبقى نوع tasks ومعرّف 5. الفصل ده بيخلي الراوتر بسيط وقابل للتوسع."
    ],
    [
     "الروابط",
     "استخدم `href=\"#/path\"` بدل أزرار عشان المستخدم يقدر يفتح في تاب جديد ويحفظ الرابط. الروابط الحقيقية بتدعم سلوك المتصفح المتوقع."
    ],
    [
     "البديل",
     "المكتبات زي React Router بتوفر تداخل وباراميترات وحماية مسارات. لما الحاجة تكبر، المكتبة أنسب. ابدأ بسيط وفهم الأساس."
    ]
   ],
   "code": "function useHash() {\n  const [hash, setHash] = React.useState(location.hash || \"#/\");\n  React.useEffect(() => {\n    const h = () => setHash(location.hash || \"#/\");\n    window.addEventListener(\"hashchange\", h);\n    return () => window.removeEventListener(\"hashchange\", h);\n  }, []);\n  return hash;\n}\n\nconst Pages = {\n  \"#/\": () => html`<h3>الرئيسية</h3>`,\n  \"#/tasks\": () => html`<h3>المهام</h3>`,\n  \"#/about\": () => html`<h3>عن التطبيق</h3>`\n};\n\nfunction App() {\n  const hash = useHash();\n  const Page = Pages[hash] || (() => html`<h3>مش موجودة</h3>`);\n  return html`<div>\n    <nav>\n      <a href=\"#/\">الرئيسية</a> · <a href=\"#/tasks\">المهام</a> · <a href=\"#/about\">عن</a>\n    </nav>\n    <${Page} />\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>المسار الحالي: ${hash}</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف صفحة رابعة.",
     "hint": "مفتاح جديد في Pages.",
     "solution": "\"#/help\": () => html`<h3>مساعدة</h3>`",
     "criteria": "الصفحة بتظهر عند الرابط."
    },
    {
     "prompt": "اعرض رسالة لمسار غير معروف.",
     "hint": "بديل عند عدم وجود مفتاح.",
     "solution": "const Page = Pages[hash] || NotFound;",
     "criteria": "المسار الغلط بيدي رسالة."
    }
   ],
   "checks": [
    "أستخدم hashchange.",
    "أستخدم روابط حقيقية."
   ],
   "questions": [
    [
     "ليه روابط بدل أزرار؟",
     [
      "أسرع",
      "فتح في تاب وحفظ الرابط",
      "أجمل"
     ],
     1,
     "سلوك المتصفح المتوقع."
    ],
    [
     "الراوتر اليدوي مناسب لـ؟",
     [
      "كل التطبيقات",
      "تطبيق صغير",
      "لا شيء"
     ],
     1,
     "المكتبة لما الحاجة تكبر."
    ]
   ],
   "progressKey": "react-v1/routing"
  },
  {
   "title": "مسارات بمعاملات",
   "goal": "تقرا معرّف من الرابط وتعرض تفاصيل.",
   "outcome": "قائمة بتربط لكل عنصر صفحة تفاصيل.",
   "sections": [
    [
     "التحليل",
     "قسّم المسار بـsplit، وخد المقاطع. `#/tasks/5` بيدي tasks و5. القيمة نص، فحوّلها لرقم لو محتاج. التحليل في دالة واحدة بيخلي الراوتر مفهوم."
    ],
    [
     "الربط",
     "كل عنصر في القائمة بيربط لمساره. الرابط بيبقى قابل للمشاركة، والرجوع للخلف شغال زي أي موقع."
    ],
    [
     "البيانات",
     "الصفحة بتقرا العنصر من الحالة بالمعرّف. لو مش موجود، اعرض رسالة ومسار رجوع. الحالة دي بتحصل كتير مع روابط قديمة."
    ],
    [
     "التمرير",
     "عند تغيير المسار، ارجع لأعلى الصفحة. المستخدم بيتوقع البداية في صفحة جديدة. سطر واحد في تأثير بيحسن التجربة."
    ]
   ],
   "code": "function useRoute() {\n  const [hash, setHash] = React.useState(location.hash || \"#/\");\n  React.useEffect(() => {\n    const h = () => setHash(location.hash || \"#/\");\n    window.addEventListener(\"hashchange\", h);\n    return () => window.removeEventListener(\"hashchange\", h);\n  }, []);\n  const parts = hash.replace(/^#\\//, \"\").split(\"/\").filter(Boolean);\n  return { hash, parts };\n}\n\nconst tasks = [{ id: 1, title: \"قراءة\" }, { id: 2, title: \"تمرين\" }];\n\nfunction App() {\n  const { parts } = useRoute();\n  if (parts[0] === \"task\") {\n    const t = tasks.find(x => x.id === Number(parts[1]));\n    return html`<div>\n      <a href=\"#/\">→ رجوع</a>\n      ${t ? html`<h3>${t.title}</h3>` : html`<p>المهمة مش موجودة</p>`}\n    </div>`;\n  }\n  return html`<ul>${tasks.map(t => html`<li key=${t.id}><a href=${\"#/task/\" + t.id}>${t.title}</a></li>`)}</ul>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف معرّف تالت وتأكد إن الرابط بيشتغل.",
     "hint": "عنصر جديد في المصفوفة.",
     "solution": "tasks.push({ id: 3, title: \"مراجعة\" });",
     "criteria": "الصفحة بتفتح بالمعرّف."
    },
    {
     "prompt": "اعرض رسالة لمعرّف غير موجود.",
     "hint": "فحص النتيجة.",
     "solution": "${t ? ... : html`<p>المهمة مش موجودة</p>`}",
     "criteria": "الرسالة بتظهر للرابط الغلط."
    }
   ],
   "checks": [
    "أحلل المسار في مكان واحد.",
    "أتعامل مع معرّف غلط."
   ],
   "questions": [
    [
     "قيمة المعرّف من الرابط نوعها؟",
     [
      "رقم",
      "نص",
      "بولين"
     ],
     1,
     "لازم تحويل لو محتاج رقم."
    ],
    [
     "معرّف غير موجود؟",
     [
      "خطأ",
      "رسالة ومسار رجوع",
      "شاشة فاضية"
     ],
     1,
     "حالة شائعة من روابط قديمة."
    ]
   ],
   "progressKey": "react-v1/route-params"
  },
  {
   "title": "مسارات متداخلة ومحمية",
   "goal": "تحمي صفحات وتنظم المسارات.",
   "outcome": "صفحة محمية بتطلب تسجيل دخول وهمي.",
   "sections": [
    [
     "الحماية",
     "قبل عرض الصفحة، افحص الشرط: فيه مستخدم؟ لو لأ، اعرض رسالة أو وجّه لصفحة الدخول. الحماية في الواجهة للراحة، والحماية الحقيقية على السيرفر."
    ],
    [
     "التداخل",
     "مسار زي `#/settings/profile` بيتقسم لمسار أب وابن. تقدر تعرض تخطيط مشترك مع محتوى متغير. التنظيم ده بيقلل التكرار."
    ],
    [
     "التوجيه",
     "تغيير الـhash برمجيًا: `location.hash = \"#/login\"`. ده بيسجل خطوة في التاريخ، فزرار الرجوع بيفضل شغال. استخدام replaceState بيغير بدون تسجيل."
    ],
    [
     "الرسائل",
     "لما صفحة محمية بتترفض، وضّح السبب. رسالة عامة مش بتفيد، والمستخدم مش هيعرف يعمل إيه."
    ]
   ],
   "code": "function useHash() {\n  const [hash, setHash] = React.useState(location.hash || \"#/\");\n  React.useEffect(() => {\n    const h = () => setHash(location.hash || \"#/\");\n    window.addEventListener(\"hashchange\", h);\n    return () => window.removeEventListener(\"hashchange\", h);\n  }, []);\n  return hash;\n}\n\nfunction App() {\n  const hash = useHash();\n  const [user, setUser] = React.useState(null);\n\n  const go = p => { location.hash = p; };\n\n  const isPrivate = hash.startsWith(\"#/account\");\n  if (isPrivate && !user) {\n    return html`<div>\n      <p>الصفحة دي محتاجة تسجيل دخول.</p>\n      <button onClick=${() => setUser({ name: \"عبدالله\" })}>دخول وهمي</button>\n      <a href=\"#/\">→ الرئيسية</a>\n    </div>`;\n  }\n\n  return html`<div>\n    <nav><a href=\"#/\">الرئيسية</a> · <a href=\"#/account\">حسابي</a></nav>\n    ${isPrivate\n      ? html`<h3>أهلاً ${user.name}</h3>`\n      : html`<button onClick=${() => go(\"#/account\")}>افتح حسابي</button>`}\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف مسار إعدادات محمي كمان.",
     "hint": "شرط إضافي على البادئة.",
     "solution": "const isPrivate = hash.startsWith(\"#/account\") || hash.startsWith(\"#/settings\");",
     "criteria": "المسار الجديد محمي بنفس المنطق."
    },
    {
     "prompt": "وجّه لصفحة الدخول بدل رسالة.",
     "hint": "location.hash = \"#/login\".",
     "solution": "if (!user) { location.hash = \"#/login\"; return null; }",
     "criteria": "التوجيه بيشتغل مع الرجوع."
    }
   ],
   "checks": [
    "أفحص الشرط قبل العرض.",
    "أوضح سبب الرفض."
   ],
   "questions": [
    [
     "الحماية في الواجهة كفاية؟",
     [
      "لأ، لازم على السيرفر",
      "أيوه",
      "حسب الحجم"
     ],
     0,
     "الواجهة ممكن تتخطى."
    ],
    [
     "location.hash = ... بيسجل في التاريخ؟",
     [
      "لأ",
      "أحيانًا",
      "أيوه"
     ],
     2,
     "زرار الرجوع بيفضل شغال."
    ]
   ],
   "progressKey": "react-v1/routing-guard"
  },
  {
   "title": "الأنماط في React",
   "goal": "تنظم الشكل بين inline وclasses.",
   "outcome": "بطاقة بتنسيق واضح بدون تكرار.",
   "sections": [
    [
     "inline",
     "style بياخد كائن بأسماء camelCase: `style=${{ padding: 8 }}`. سريع للتجارب والحالات الديناميكية. مش مناسب للتصميم الكامل، لأن التكرار بيكبر والتنسيق مش قابل لإعادة الاستخدام."
    ],
    [
     "classes",
     "استخدم className مع CSS في الموقع. أنسب للتصميم العام، وبيسمح بالحالات والاستجابة. React مش بيمنع CSS عادي، والأغلبية بتستخدمه."
    ],
    [
     "الحالة",
     "للتغيير حسب الحالة، ادمج الكلاسات: className بيبقى card ومعاها is-done لما تكون منجزة. النمط ده بسيط وواضح، وبيخلي التنسيق في CSS."
    ],
    [
     "التنظيم",
     "ملف أنماط لكل مكوّن أو ملف عام للتصميم. الأسماء الواضحة بتمنع التصادم. في المشاريع الكبيرة، أدوات CSS-in-JS بديل، لكنها مش شرط."
    ]
   ],
   "code": "function Card({ title, done }) {\n  const cls = \"card\" + (done ? \" is-done\" : \"\");\n  return html`<div className=${cls} style=${{ border: \"1px solid #ddd\", borderRadius: \"8px\", padding: \"8px\", marginBottom: \"6px\", background: done ? \"#ecfdf5\" : \"#fff\" }}>\n    <strong>${title}</strong>\n  </div>`;\n}\n\nfunction App() {\n  const [done, setDone] = React.useState(false);\n  return html`<div>\n    <button onClick=${() => setDone(d => !d)}>تبديل الحالة</button>\n    <${Card} title=\"قراءة\" done=${done} />\n    <${Card} title=\"تمرين\" done=${false} />\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف كلاس تحذير عند حالة معينة.",
     "hint": "دمج شرطي.",
     "solution": "const cls = \"card\" + (warn ? \" is-warn\" : \"\");",
     "criteria": "الكلاس بيتضاف حسب الحالة."
    },
    {
     "prompt": "انقل التنسيق لكائن مشترك بدل التكرار.",
     "hint": "const cardStyle = {...}.",
     "solution": "const cardStyle = { border: \"1px solid #ddd\", borderRadius: \"8px\", padding: \"8px\" };",
     "criteria": "التنسيق متعرّف مرة واحدة."
    }
   ],
   "checks": [
    "أستخدم className للتصميم.",
    "أدمج الكلاسات حسب الحالة."
   ],
   "questions": [
    [
     "style في React بأسماء إيه؟",
     [
      "نصوص",
      "kebab-case",
      "camelCase"
     ],
     2,
     "backgroundColor مش background-color."
    ],
    [
     "inline لكل التصميم؟",
     [
      "أسرع",
      "مناسب",
      "بيزود التكرار"
     ],
     2,
     "CSS أنسب للتصميم العام."
    ]
   ],
   "progressKey": "react-v1/styling"
  },
  {
   "title": "أنماط المكوّنات",
   "goal": "تختار النمط المناسب لكل حالة.",
   "outcome": "مكوّن مرن بأنماط مختلفة.",
   "sections": [
    [
     "التركيب",
     "الحاوية مع children، والمكوّن اللي بيستقبل render prop أو دالة. الأنماط دي بتخلي السلوك قابل للتخصيص بدون props كتير."
    ],
    [
     "المركّب",
     "مكوّنات مرتبطة زي Tabs وTabList وTab بتشتغل مع بعض. الحالة بتتشارك بـContext داخلي، والاستخدام بيبقى واضح. النمط ده شائع في المكتبات."
    ],
    [
     "التحكم",
     "مكوّن بيقبل `value` و`onChange` للتحكم الكامل، أو حالة داخلية لو مش ممررة. المرونة دي بتخلي نفس المكوّن ينفع في حالات مختلفة."
    ],
    [
     "الاختيار",
     "ابدأ بأبسط نمط يحل المشكلة. الأنماط المعقدة بتدفع تمنها في القراءة. لما تلاقي نفس المنطق بيتكرر، وقتها تفكر في نمط أقوى."
    ]
   ],
   "code": "function Field({ label, value, onChange }) {\n  const [inner, setInner] = React.useState(\"\");\n  const controlled = value !== undefined;\n  const v = controlled ? value : inner;\n  const set = controlled ? onChange : setInner;\n  return html`<label style=${{ display: \"block\", marginBottom: \"6px\" }}>\n    <span style=${{ fontSize: \"12px\", color: \"#555\" }}>${label}</span>\n    <input value=${v} onChange=${e => set(e.target.value)} style=${{ display: \"block\", width: \"100%\" }} />\n  </label>`;\n}\n\nfunction App() {\n  const [name, setName] = React.useState(\"\");\n  return html`<div>\n    <${Field} label=\"متحكم فيه\" value=${name} onChange=${setName} />\n    <${Field} label=\"داخلي\" />\n    <p>القيمة: ${name || \"—\"}</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "خلي Field يقبل نص مساعدة.",
     "hint": "prop hint.",
     "solution": "{ label, hint, value, onChange } // <small>{hint}</small>",
     "criteria": "النص بيظهر تحت الحقل."
    },
    {
     "prompt": "استخدم Field مرتين بحالتين مختلفتين.",
     "hint": "واحد متحكم وواحد داخلي.",
     "solution": "html`<div><${Field} label=\"أ\" value=${x} onChange=${setX} /><${Field} label=\"ب\" /></div>`",
     "criteria": "الاتنين شغالين."
    }
   ],
   "checks": [
    "أبدأ بأبسط نمط.",
    "أدعم التحكم والاستقلال."
   ],
   "questions": [
    [
     "نمط مرن بلا props كتير؟",
     [
      "Context دايmًا",
      "children أو render prop",
      "props كتير"
     ],
     1,
     "التركيب بيقلل الواجهة."
    ],
    [
     "الأنماط المعقدة؟",
     [
      "ممنوعة",
      "تبدأ بيها",
      "لما تتكرر الحاجة"
     ],
     2,
     "البساطة أولًا."
    ]
   ],
   "progressKey": "react-v1/component-patterns"
  },
  {
   "title": "متحكم فيه وغير متحكم",
   "goal": "تختار النمط المناسب لكل حقل.",
   "outcome": "نموذج فيه حقلين بنمطين مختلفين.",
   "sections": [
    [
     "المتحكم",
     "القيمة في الحالة، وكل تغيير بيرجع للحالة. التحقق الفوري والتفريغ والتحويل بيبقوا سهلين. النمط ده الافتراضي في React، ومناسب لمعظم الحقول."
    ],
    [
     "غير المتحكم",
     "القيمة في الـDOM، وتتقرأ عند الحاجة بـref. أقل كود وأسرع في النماذج الكبيرة. مناسب للحقول اللي مش محتاجة تحقق فوري، والملفات."
    ],
    [
     "الخلط",
     "تقدر تخلط النمطين في نموذج واحد. القاعدة إن كل حقل يبقى واضح النمط، وميتحولش من نص لآخر بدون سبب. الوضوح أهم من التوحيد الشكلي."
    ],
    [
     "الملفات",
     "input type=file لازم يبقى غير متحكم، لأن قيمته مش قابلة للتحديد من الكود لأسباب أمنية. دي حالة إجبارية مش اختيار."
    ]
   ],
   "code": "function App() {\n  const [title, setTitle] = React.useState(\"\");\n  const emailRef = React.useRef(null);\n\n  function onSubmit(e) {\n    e.preventDefault();\n    console.log(\"متحكم:\", title, \"| غير متحكم:\", emailRef.current.value);\n  }\n\n  return html`<form onSubmit=${onSubmit}>\n    <input value=${title} onChange=${e => setTitle(e.target.value)} placeholder=\"عنوان\" aria-label=\"عنوان\" />\n    <input ref=${emailRef} placeholder=\"بريد\" aria-label=\"بريد\" defaultValue=\"\" />\n    <button>إرسال</button>\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>العنوان: ${title || \"—\"}</p>\n  </form>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اقرا قيمة الحقل غير المتحكم فيه عند الإرسال.",
     "hint": "ref.current.value.",
     "solution": "const v = emailRef.current.value;",
     "criteria": "القيمة بتظهر في الكونسول."
    },
    {
     "prompt": "حوّل حقل البريد لمتحكم فيه.",
     "hint": "value + onChange + state.",
     "solution": "const [email, setEmail] = React.useState(\"\");\n// <input value={email} onChange={e => setEmail(e.target.value)} />",
     "criteria": "الحقل بيتحدث مع الحالة."
    }
   ],
   "checks": [
    "أستخدم المتحكم للنماذج العادية.",
    "أستخدم ref للملفات."
   ],
   "questions": [
    [
     "input type=file متحكم فيه؟",
     [
      "لأ، ممنوع",
      "أيوه",
      "اختياري"
     ],
     0,
     "المتصفح بيمنع تحديد القيمة."
    ],
    [
     "غير المتحكم أسرع في إيه؟",
     [
      "النماذج الكبيرة",
      "الشبكة",
      "التصميم"
     ],
     0,
     "كود أقل لكل حقل."
    ]
   ],
   "progressKey": "react-v1/uncontrolled"
  },
  {
   "title": "التحقق من النماذج",
   "goal": "تتحقق من الحقول وتعرض أخطاء واضحة.",
   "outcome": "نموذج بيرفض القيم الغلط برسالة لكل حقل.",
   "sections": [
    [
     "القواعد",
     "دالة تحقق بترجع كائن أخطاء: مفتاح لكل حقل ورسالة. الفصل ده بيخلي القواعد قابلة للاختبار وإعادة الاستخدام في أكتر من نموذج."
    ],
    [
     "التوقيت",
     "التحقق عند الإرسال أساسي. التحقق أثناء الكتابة ممكن يكون مزعج قبل ما المستخدم يخلص. الحل الوسط: تحقق عند الخروج من الحقل أو بعد أول محاولة إرسال."
    ],
    [
     "العرض",
     "رسالة جنب الحقل مع ربطها بـaria-describedby. الحقل الغلط بياخد aria-invalid. النقطة دي بتخدم قارئ الشاشة وبتخلي المشكلة واضحة."
    ],
    [
     "الخادم",
     "التحقق في الواجهة للراحة، والتحقق في الخادم للحماية. أي حد يقدر يتخطى الواجهة. القاعدة: الاتنين، والرسائل مبنية على ردود الخادم كمان."
    ]
   ],
   "code": "function validate(v) {\n  const e = {};\n  if (!v.name || v.name.trim().length < 2) e.name = \"الاسم حرفين على الأقل\";\n  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(v.email || \"\")) e.email = \"بريد غير صالح\";\n  const n = Number(v.age);\n  if (!Number.isFinite(n) || n < 10 || n > 99) e.age = \"العمر بين 10 و99\";\n  return e;\n}\n\nfunction App() {\n  const [v, setV] = React.useState({ name: \"\", email: \"\", age: \"\" });\n  const [touched, setTouched] = React.useState({});\n\n  const errors = validate(v);\n  const show = k => touched[k] && errors[k];\n\n  return html`<form onSubmit=${e => { e.preventDefault(); setTouched({ name: true, email: true, age: true }); console.log(Object.keys(errors).length); }}>\n    <label style=${{ display: \"block\" }}>الاسم\n      <input value=${v.name} onChange=${e => setV({ ...v, name: e.target.value })} onBlur=${() => setTouched(t => ({ ...t, name: true }))} aria-invalid=${!!show(\"name\")} style=${{ display: \"block\", width: \"100%\" }} />\n    </label>\n    ${show(\"name\") ? html`<p style=${{ color: \"#b91c1c\", fontSize: \"12px\" }}>${errors.name}</p>` : null}\n    <label style=${{ display: \"block\" }}>البريد\n      <input value=${v.email} onChange=${e => setV({ ...v, email: e.target.value })} onBlur=${() => setTouched(t => ({ ...t, email: true }))} style=${{ display: \"block\", width: \"100%\" }} />\n    </label>\n    ${show(\"email\") ? html`<p style=${{ color: \"#b91c1c\", fontSize: \"12px\" }}>${errors.email}</p>` : null}\n    <button>إرسال</button>\n  </form>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف تحقق للعمر.",
     "hint": "قاعدة في validate.",
     "solution": "if (!Number.isFinite(n) || n < 10) e.age = \"العمر صغير\";",
     "criteria": "الرسالة بتظهر للحقل."
    },
    {
     "prompt": "امنع الإرسال لو فيه أخطاء.",
     "hint": "افحص عدد المفاتيح.",
     "solution": "if (Object.keys(errors).length) return;",
     "criteria": "الإرسال بيتوقف عند الخطأ."
    }
   ],
   "checks": [
    "أجمع الأخطاء في كائن.",
    "أربط الرسالة بالحقل."
   ],
   "questions": [
    [
     "التحقق في الواجهة كفاية؟",
     [
      "لأ، الخادم ضروري",
      "أيوه",
      "حسب الحقل"
     ],
     0,
     "الواجهة ممكن تتخطى."
    ],
    [
     "aria-invalid بيفيد مين؟",
     [
      "الأداء",
      "الشبكة",
      "قارئ الشاشة"
     ],
     2,
     "بيوصل حالة الحقل."
    ]
   ],
   "progressKey": "react-v1/validation"
  },
  {
   "title": "إمكانية الوصول في React",
   "goal": "تبني واجهة شغالة بالكيبورد وقارئ الشاشة.",
   "outcome": "أزرار وحقول معلّمة صح وقابلة للتنقل.",
   "sections": [
    [
     "العناصر الحقيقية",
     "استخدم button وinput وlabel بدل div. العناصر الحقيقية بتيجي بالكيبورد والأدوار جاهزة. إعادة بناء السلوك يدويًا مكلفة وناقصة."
    ],
    [
     "التسميات",
     "كل حقل له label أو aria-label، وكل زرار له نص واضح. الأيقونة لوحدها مش كفاية. التسمية أول ما بيقرأه قارئ الشاشة."
    ],
    [
     "الحالة",
     "aria-pressed وaria-expanded وaria-live بتوصل التغييرات. القائمة اللي بتتحدث محتاجة إعلان polite عشان المستخدم يعرف إن فيه جديد."
    ],
    [
     "الاختبار",
     "تنقل بالـTab وشوف هل توصل لكل حاجة وتشوف التركيز. لو ضعت، المستخدم هيضيع. الاختبار ده أسرع وأصدق من أي أداة."
    ]
   ],
   "code": "function App() {\n  const [open, setOpen] = React.useState(false);\n  const [items, setItems] = React.useState([]);\n\n  return html`<div>\n    <button aria-expanded=${open} aria-controls=\"panel\" onClick=${() => setOpen(o => !o)}>\n      ${open ? \"إخفاء\" : \"إظهار\"} اللوحة\n    </button>\n    ${open ? html`<section id=\"panel\" style=${{ border: \"1px solid #ddd\", padding: \"8px\", marginTop: \"6px\" }}>\n      <label>اسم الحقل\n        <input style=${{ display: \"block\", width: \"100%\" }} aria-describedby=\"hint\" />\n      </label>\n      <span id=\"hint\" style=${{ fontSize: \"12px\", color: \"#555\" }}>اكتب أي نص</span>\n    </section>` : null}\n    <button onClick=${() => setItems(l => [...l, \"عنصر \" + (l.length + 1)])}>إضافة عنصر</button>\n    <p aria-live=\"polite\" style=${{ fontSize: \"13px\" }}>عدد العناصر: ${items.length}</p>\n    <ul>${items.map((x, i) => html`<li key=${i}>${x}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف aria-pressed لزرار تبديل.",
     "hint": "String(open).",
     "solution": "aria-pressed=${String(open)}",
     "criteria": "الحالة معلنة للزرار."
    },
    {
     "prompt": "انقل التركيز لحقل جوه اللوحة عند الفتح.",
     "hint": "ref + useEffect.",
     "solution": "React.useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);",
     "criteria": "التركيز بينتقل بعد الفتح."
    }
   ],
   "checks": [
    "أستخدم عناصر HTML الحقيقية.",
    "أعلن التغييرات بـaria-live."
   ],
   "questions": [
    [
     "div كزرار؟",
     [
      "ممنوع",
      "شغال بالكيبورد",
      "محتاج كود كامل"
     ],
     2,
     "button أوفر وأأمن."
    ],
    [
     "aria-live بيعمل إيه؟",
     [
      "بيخفي",
      "بيعلن التغيير",
      "بيسرع"
     ],
     1,
     "مهم للتحديثات الديناميكية."
    ]
   ],
   "progressKey": "react-v1/a11y"
  },
  {
   "title": "key وإعادة التنسيق",
   "goal": "تفهم كيف React بيحدث الشجرة.",
   "outcome": "قائمة بتحافظ على حالة العناصر عند الترتيب.",
   "sections": [
    [
     "المقارنة",
     "React بيقارن العنصر الجديد بالقديم بنفس المكان والنوع. لو النوع اتغير، بيعيد البناء. لو نفسه، بيحدث الخصائص بس. الفهم ده بيشرح سلوك كتير."
    ],
    [
     "key في القوائم",
     "key بيقول React إن العنصر ده هو نفسه اللي كان موجود. مع key صحيح، إعادة الترتيب بتنقل العنصر مع حالته. مع الفهرس، الحالة بتتنقل لعنصر تاني."
    ],
    [
     "إعادة التركيب بالقصد",
     "تغيير key بيعيد بناء المكوّن من الصفر، وده مفيد لما تحب تصفّر حالة مكوّن (زي نموذج جديد). النمط ده أداة مش حادثة."
    ],
    [
     "الحذر",
     "استخدام key عشوائي كل رسم بيكسر الأداء ويصفّر الحالة باستمرار. أي key متغير بدون سبب بيبوّظ التجربة. القاعدة: معرّف ثابت من البيانات."
    ]
   ],
   "code": "function Item({ label }) {\n  const [n, setN] = React.useState(0);\n  return html`<li style=${{ marginBottom: \"4px\" }}>\n    ${label} · ${n} <button onClick=${() => setN(x => x + 1)}>+</button>\n  </li>`;\n}\n\nfunction App() {\n  const [items, setItems] = React.useState([\"أ\", \"ب\", \"ج\"]);\n  const [useIndex, setUseIndex] = React.useState(false);\n\n  return html`<div>\n    <button onClick=${() => setItems(list => [...list].reverse())}>اعكس الترتيب</button>\n    <button onClick=${() => setUseIndex(v => !v)}>key بالفهرس: ${String(useIndex)}</button>\n    <ul>${items.map((x, i) => html`<${Item} key=${useIndex ? i : x} label=${x} />`)}</ul>\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>اضغط + على عنصر، بعدين اعكس وشوف العدّاد بيتحرك إزاي.</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "استخدم key ثابت من البيانات.",
     "hint": "x بدل i.",
     "solution": "key=${x}",
     "criteria": "العدّاد بيفضل مع العنصر بعد العكس."
    },
    {
     "prompt": "صفّر حالة مكوّن بتغيير key.",
     "hint": "key=${value}.",
     "solution": "html`<${Form} key=${formId} />`",
     "criteria": "النموذج بيتصفّر عند تغيير المعرّف."
    }
   ],
   "checks": [
    "أستخدم key من البيانات.",
    "أستخدم تغيير key للتصفير بالقصد."
   ],
   "questions": [
    [
     "key بالفهرس مع العكس؟",
     [
      "مثالي",
      "بيلخبط الحالة",
      "أسرع"
     ],
     1,
     "الحالة بتتنقل لعنصر تاني."
    ],
    [
     "تغيير key بيعمل إيه؟",
     [
      "إعادة بناء المكوّن",
      "مفيش أثر",
      "بيوقف الأحداث"
     ],
     0,
     "أداة لتصفير الحالة."
    ]
   ],
   "progressKey": "react-v1/reconciliation"
  },
  {
   "title": "عدم تغيير الحالة (immutability)",
   "goal": "تفهم ليه النسخ شرط للرسم.",
   "outcome": "تعديل مباشر بيفشل ونسخة بتشتغل.",
   "sections": [
    [
     "المقارنة بالمرجع",
     "React بيقارن الحالة بالمرجع (===). لو عدلت الكائن الموجود، المرجع زي ما هو، فمفيش رسم. النسخة بتغير المرجع، والرسم بيحصل."
    ],
    [
     "الأنماط",
     "للكائن `{...obj, key: v}`، وللمصفوفة `[...arr]` مع map/filter/slice. تجنب push وsplice وdelete على الحالة. الأنماط دي قصيرة وآمنة."
    ],
    [
     "العميق",
     "النسخة سطحية، فالمستويات الداخلية مشتركة. لو عدلت مستوى داخلي، لازم تنسخه. المكتبات بتساعد، لكن الفهم الأساسي ضروري."
    ],
    [
     "الأدوات",
     "structuredClone للنسخ العميق عند الحاجة، وObject.freeze في التطوير لكشف التعديل المباشر. الأدوات دي بتساعد في التشخيص مش في التصميم."
    ]
   ],
   "code": "function App() {\n  const [items, setItems] = React.useState([{ id: 1, t: \"أ\", done: false }]);\n\n  function bad() {\n    items[0].done = !items[0].done;\n    setItems(items);\n    console.log(\"تعديل مباشر: مفيش رسم مضمون\");\n  }\n\n  function good() {\n    setItems(list => list.map(i => i.id === 1 ? { ...i, done: !i.done } : i));\n    console.log(\"نسخة: رسم مضمون\");\n  }\n\n  return html`<div>\n    <p>${items[0].done ? \"✓\" : \"•\"} ${items[0].t}</p>\n    <button onClick=${bad}>تعديل مباشر</button>\n    <button onClick=${good}>نسخة</button>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "صلّح دالة بتعمل push على الحالة.",
     "hint": "spread.",
     "solution": "setItems(list => [...list, newItem]);",
     "criteria": "الرسم بيحصل صح."
    },
    {
     "prompt": "جمّد الحالة في التطوير لكشف التعديل المباشر.",
     "hint": "Object.freeze.",
     "solution": "React.useEffect(() => { Object.freeze(items); }, [items]);",
     "criteria": "التعديل المباشر بيرمي خطأ."
    }
   ],
   "checks": [
    "أنسخ قبل التعديل.",
    "أنسخ المستويات المتداخلة."
   ],
   "questions": [
    [
     "التعديل المباشر بيرسم؟",
     [
      "أسرع",
      "مش مضمون",
      "دايمًا"
     ],
     1,
     "المرجع مش بيتغير."
    ],
    [
     "push على الحالة؟",
     [
      "أسرع",
      "مطلوب",
      "ممنوع"
     ],
     2,
     "لازم نسخة."
    ]
   ],
   "progressKey": "react-v1/immutability"
  },
  {
   "title": "تجميع التحديثات والتحديث غير المتزامن",
   "goal": "تفهم ترتيب تحديثات الحالة.",
   "outcome": "توقعات صحيحة لعدد الرسومات.",
   "sections": [
    [
     "التجميع",
     "React بيجمع التحديثات في نفس الحدث في رسم واحد. ده بيقلل الشغل وبيخلي الأداء أفضل. النتيجة إن تلات setState مش معناهم تلات رسومات."
    ],
    [
     "الصيغة الدالية",
     "لو بتحدث بناءً على القيمة السابقة، استخدم الدالة. التجميع بيعني إن القيمة المقروءة من المتغير مش محدثة، والدالة بتاخد أحدث قيمة."
    ],
    [
     "بعد await",
     "في React 18، التحديثات بعد await بتتجمع كمان. الترتيب بيتحدد بالتنفيذ، لكن عدد الرسومات مش مضمون يكون واحد في كل الحالات. الاعتماد على عدد الرسومات في منطق العمل خطأ."
    ],
    [
     "الآثار",
     "لو محتاج تعرف القيمة بعد التحديث، استخدم useEffect على القيمة أو نفّذ المنطق في الحدث نفسه. قراءة الحالة بعد set مباشرةً مصدر لبس دايm."
    ]
   ],
   "code": "function App() {\n  const [n, setN] = React.useState(0);\n  const renders = React.useRef(0);\n  renders.current++;\n\n  function three() {\n    setN(x => x + 1);\n    setN(x => x + 1);\n    setN(x => x + 1);\n    console.log(\"طلبت 3 زيادات\");\n  }\n\n  function same() {\n    setN(n + 1);\n    setN(n + 1);\n    console.log(\"اتنين بنفس القيمة القديمة\");\n  }\n\n  return html`<div>\n    <p>القيمة: ${n}</p>\n    <p>عدد الرسومات: ${renders.current}</p>\n    <button onClick=${three}>3 زيادات بالدالة</button>\n    <button onClick=${same}>2 بنفس القيمة</button>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اضغط 3 زيادات واقرا عدد الرسومات.",
     "hint": "عدّاد في ref.",
     "solution": "// التلاتة بيتجمعوا في رسم واحد",
     "criteria": "العدد بيزيد بواحد فقط."
    },
    {
     "prompt": "صلّح التحديث المتكرر بنفس القيمة.",
     "hint": "صيغة دالية.",
     "solution": "setN(x => x + 1); setN(x => x + 1);",
     "criteria": "الزيادة بتبقى 2."
    }
   ],
   "checks": [
    "أستخدم الصيغة الدالية للتحديث المتكرر.",
    "أعرف إن الرسم مش فوري."
   ],
   "questions": [
    [
     "تلات setState في حدث واحد؟",
     [
      "رسم واحد",
      "ولا رسم",
      "تلات رسومات"
     ],
     0,
     "React بيجمع التحديثات."
    ],
    [
     "قراءة الحالة بعد set مباشرة؟",
     [
      "القيمة الجديدة",
      "القيمة القديمة",
      "خطأ"
     ],
     1,
     "الرسم التالي هو اللي بيشوفها."
    ]
   ],
   "progressKey": "react-v1/batching"
  },
  {
   "title": "تأثيرات وأحداث: التقسيم الصح",
   "goal": "تعرف تحط المنطق في الحدث ولا في التأثير.",
   "outcome": "منطق في المكان الصحيح بدون رسم زيادة.",
   "sections": [
    [
     "الحدث",
     "لو المنطق نتيجة فعل مستخدم (ضغط، إرسال)، مكانه في المعالج. تنفيذه في تأثير بيخلي السلوك مش مباشر وبيصعب تتبعه."
    ],
    [
     "التأثير",
     "لو المنطق مرتبط بظهور المكوّن أو تغيير قيمة لأسباب خارجية (شبكة، تخزين، مستمع)، مكانه في التأثير. القاعدة: التأثير للتفاعل مع الخارج."
    ],
    [
     "التكرار",
     "منطق في التأثير بيراقب قيمة بيشتغل بعد الرسم، وده بيسبب رسم زيادة لو بيحدث حالة. لو ينفع في الحدث، حطه في الحدث."
    ],
    [
     "الاستثناء",
     "أحيانًا تحتاج تأثير لضمان التنفيذ بعد أي تغيير (زي حفظ تلقائي). ساعتها وثّق السبب في تعليق. التوثيق بيمنع الحيرة بعدين."
    ]
   ],
   "code": "function App() {\n  const [items, setItems] = React.useState([]);\n  const [saved, setSaved] = React.useState(0);\n\n  function add() {\n    const next = [...items, { id: Date.now(), title: \"مهمة \" + (items.length + 1) }];\n    setItems(next);\n    localStorage.setItem(\"react-v1.demo\", JSON.stringify(next));\n    setSaved(s => s + 1);\n    console.log(\"حفظ في الحدث: رسم واحد\");\n  }\n\n  return html`<div>\n    <button onClick=${add}>إضافة وحفظ</button>\n    <p>${items.length} عنصر · حفظ ${saved} مرة</p>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "انقل الحفظ لتأثير وشوف عدد الرسومات.",
     "hint": "useEffect على items.",
     "solution": "React.useEffect(() => { localStorage.setItem(\"k\", JSON.stringify(items)); }, [items]);",
     "criteria": "السلوك نفسه، لكن اعرف الفرق في القراءة."
    },
    {
     "prompt": "اشرح إمتى تحتاج تأثير للحفظ التلقائي.",
     "hint": "لو الحالة بتتغير من أماكن كتير.",
     "solution": "// تأثير بيغطي كل مسارات التغيير بدل تكرار الحفظ",
     "criteria": "الشرح بيوضح المقايضة."
    }
   ],
   "checks": [
    "أضع منطق الفعل في الحدث.",
    "أستخدم التأثير للخارج فقط."
   ],
   "questions": [
    [
     "حفظ بعد كل تغيير من أماكن كتير؟",
     [
      "في كل حدث",
      "لا شيء",
      "تأثير على القيمة"
     ],
     2,
     "التأثير بيغطي المسارات."
    ],
    [
     "منطق الضغط مكانه؟",
     [
      "الـreducer فقط",
      "التأثير",
      "الحدث"
     ],
     2,
     "الحدث أوضح وأقل رسومات."
    ]
   ],
   "progressKey": "react-v1/effects-vs-events"
  },
  {
   "title": "hook لجلب البيانات",
   "goal": "تستخرج منطق الجلب في hook قابل لإعادة الاستخدام.",
   "outcome": "hook بيرجع بيانات وحالة وإعادة محاولة.",
   "sections": [
    [
     "التصميم",
     "الـhook بياخد الرابط ويرجع `{ status, data, error, retry }`. المكوّن بيتعامل مع العرض بس. التقسيم ده بيقلل تكرار منطق الجلب."
    ],
    [
     "الاعتماديات",
     "الرابط وإعادة المحاولة في المصفوفة. تغيير أي واحد بيجلب من جديد. المصفوفة الصحيحة شرط لسلوك صحيح."
    ],
    [
     "الإلغاء",
     "AbortController في التنظيف. الـhook مسؤول عن منع تحديث مكوّن مش موجود. المكوّن مش لازم يعرف التفاصيل دي."
    ],
    [
     "الاستخدام",
     "أكتر من شاشة بتستخدم نفس الـhook بروابط مختلفة. الاختبار بيبقى أسهل لأن المنطق معزول. ده النمط الشائع في التطبيقات الحقيقية."
    ]
   ],
   "code": "function useFetch(url) {\n  const [state, setState] = React.useState({ status: \"loading\", data: null, error: null });\n  const [tick, setTick] = React.useState(0);\n\n  React.useEffect(() => {\n    const c = new AbortController();\n    setState({ status: \"loading\", data: null, error: null });\n    (async () => {\n      try {\n        const res = await fetch(url, { signal: c.signal });\n        if (!res.ok) throw new Error(\"HTTP \" + res.status);\n        const data = await res.json();\n        setState({ status: \"ready\", data, error: null });\n      } catch (e) {\n        if (e.name === \"AbortError\") return;\n        setState({ status: \"error\", data: null, error: e.message });\n      }\n    })();\n    return () => c.abort();\n  }, [url, tick]);\n\n  return { ...state, retry: () => setTick(t => t + 1) };\n}\n\nfunction App() {\n  const s = useFetch(\"https://jsonplaceholder.typicode.com/todos/1\");\n  if (s.status === \"loading\") return html`<p>بنجيب...</p>`;\n  if (s.status === \"error\") return html`<div><p>فشل: ${s.error}</p><button onClick=${s.retry}>إعادة</button></div>`;\n  return html`<p>${s.data.title}</p>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "استخدم نفس الـhook في مكوّنين بروابط مختلفة.",
     "hint": "استخدام متكرر.",
     "solution": "html`<div><${A} /><${B} /></div>`",
     "criteria": "كل واحد ليه حالة مستقلة."
    },
    {
     "prompt": "أضف خيار تحويل البيانات.",
     "hint": "معامل mapper.",
     "solution": "useFetch(url, d => d.title)",
     "criteria": "البيانات بترجع بالشكل المطلوب."
    }
   ],
   "checks": [
    "أرجع حالة موحدة.",
    "ألغي الطلب في التنظيف."
   ],
   "questions": [
    [
     "الـhook بيمنع تحديث مكوّن مش موجود؟",
     [
      "أيوه بالتنظيف",
      "المكوّن مسؤول",
      "لأ"
     ],
     0,
     "الإلغاء جوه الـhook."
    ],
    [
     "الرابط في المصفوفة؟",
     [
      "مطلوب",
      "مش مهم",
      "يكسر"
     ],
     0,
     "تغييره لازم يجلب من جديد."
    ]
   ],
   "progressKey": "react-v1/fetch-hook"
  },
  {
   "title": "ذاكرة مؤقتة بسيطة",
   "goal": "تقلل الطلبات المتكررة في React.",
   "outcome": "طلب واحد لنفس الرابط خلال المدة.",
   "sections": [
    [
     "الفكرة",
     "Map على مستوى الوحدة بيخزن النتيجة مع وقت. قبل الطلب، افحص المدة. النمط ده بيقلل الحمل في التنقل بين الصفحات."
    ],
    [
     "الموقع",
     "الذاكرة المؤقتة مش حالة مكوّن، فمكانها بره React. لو حطيتها في state، كل مكوّن هيكون عنده نسخة. الموقع الصح بيخلي المشاركة ممكنة."
    ],
    [
     "الصلاحية",
     "حدد مدة واضحة، وامسح عند التحديث اليدوي. البيانات القديمة بتبان غلط في الأسعار والحالة. الإبطال جزء من التصميم."
    ],
    [
     "الحدود",
     "في التطبيقات الكبيرة، مكتبات الجلب بتوفر إبطال وإعادة تحميل تلقائي. للتطبيق المتوسط، Map بسيطة كفاية ومفهومة."
    ]
   ],
   "code": "const cache = new Map();\nconst TTL = 5000;\n\nasync function getJson(url) {\n  const hit = cache.get(url);\n  if (hit && Date.now() - hit.at < TTL) {\n    console.log(\"من الذاكرة المؤقتة\");\n    return hit.data;\n  }\n  const res = await fetch(url);\n  const data = await res.json();\n  cache.set(url, { data, at: Date.now() });\n  console.log(\"من الشبكة\");\n  return data;\n}\n\nfunction App() {\n  const [n, setN] = React.useState(0);\n  React.useEffect(() => {\n    getJson(\"https://jsonplaceholder.typicode.com/todos/1\").then(d => setN(d.id));\n  }, []);\n  return html`<p>المعرّف: ${n}</p>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف دالة تمسح الذاكرة المؤقتة.",
     "hint": "cache.clear().",
     "solution": "const clearCache = () => cache.clear();",
     "criteria": "الطلب الجاي بيروح للشبكة."
    },
    {
     "prompt": "اختبر طلبين متتاليين لنفس الرابط.",
     "hint": "استدعِ getJson مرتين.",
     "solution": "getJson(url).then(() => getJson(url));",
     "criteria": "الطباعة بتقول من الذاكرة المؤقتة في التاني."
    }
   ],
   "checks": [
    "أخزن بره المكوّن.",
    "أحدد مدة وإبطال."
   ],
   "questions": [
    [
     "الذاكرة المؤقتة في useState؟",
     [
      "أسرع",
      "مثالية",
      "بتدي نسخة لكل مكوّن"
     ],
     2,
     "المشاركة تحتاج موقع مشترك."
    ],
    [
     "نسيان الإبطال؟",
     [
      "بيانات قديمة",
      "أسرع",
      "مفيش أثر"
     ],
     0,
     "المستخدم بيشوف بيانات مش محدثة."
    ]
   ],
   "progressKey": "react-v1/caching"
  },
  {
   "title": "اختبار المنطق في React",
   "goal": "تختبر الـreducer والدوال النقية بدون واجهة.",
   "outcome": "اختبارات بتغطي الأفعال والحالات الحدية.",
   "sections": [
    [
     "الأساس",
     "الـreducer دالة نقية، فاختباره مباشر: مرر حالة وفعل، وقارن. ده أسرع وأدق من محاكاة واجهة كاملة، وبيغطي المنطق الحقيقي."
    ],
    [
     "الحالات الحدية",
     "قائمة فاضية، معرّف مش موجود، عنوان فاضي، تكرار. الأخطاء بتظهر هنا أكتر من المسار السعيد. اكتب الحالة المتوقعة صريحة."
    ],
    [
     "المكوّنات",
     "لو محتاج اختبار مكوّن، استخدم أدوات مثل Testing Library. في الكورس ده، الاختبارات على المنطق بتغطي أهم جزء بدون تعقيد الأدوات."
    ],
    [
     "العادة",
     "شغّل الاختبارات مع كل تعديل. اختبار مش بيتشغل مش بيفيد. الأتمتة بتحول الاختبار لعادة، والعادة هي اللي بتحمي."
    ]
   ],
   "code": "function reducer(state, action) {\n  switch (action.type) {\n    case \"add\": {\n      const t = String(action.title || \"\").trim();\n      if (!t) return { ...state, error: \"مطلوب\" };\n      return { items: [...state.items, { id: state.items.length + 1, title: t }], error: \"\" };\n    }\n    case \"remove\": return { ...state, items: state.items.filter(i => i.id !== action.id) };\n    default: return state;\n  }\n}\n\nfunction check(label, actual, expected) {\n  const ok = JSON.stringify(actual) === JSON.stringify(expected);\n  console.log((ok ? \"✓\" : \"✗\") + \" \" + label);\n  return ok;\n}\n\nconst s0 = { items: [], error: \"\" };\nconst s1 = reducer(s0, { type: \"add\", title: \"أ\" });\ncheck(\"إضافة\", s1.items.length, 1);\ncheck(\"عنوان فاضي\", reducer(s0, { type: \"add\", title: \"  \" }).error, \"مطلوب\");\ncheck(\"حذف\", reducer(s1, { type: \"remove\", id: 1 }).items.length, 0);\ncheck(\"فعل غير معروف\", reducer(s1, { type: \"x\" }), s1);\n\nmount(html`<p>شوف الكونسول</p>`);\nconsole.log(\"خلصت الاختبارات\");",
   "tasks": [
    {
     "prompt": "أضف اختبار لحذف معرّف مش موجود.",
     "hint": "الطول ما يتغيرش.",
     "solution": "check(\"حذف غير موجود\", reducer(s1, { type: \"remove\", id: 99 }).items.length, 1);",
     "criteria": "الاختبار بينجح."
    },
    {
     "prompt": "أضف اختبار لمنع التكرار لو مطبق في الـreducer.",
     "hint": "قاعدة التكرار.",
     "solution": "check(\"مكرر\", reducer(s1, { type: \"add\", title: \"أ\" }).error, \"مكرر\");",
     "criteria": "الاختبار بيغطي الحالة."
    }
   ],
   "checks": [
    "أختبر الـreducer مباشرة.",
    "أغطي الحالات الحدية."
   ],
   "questions": [
    [
     "أسرع اختبار لمنطق الحالة؟",
     [
      "الـreducer مباشرة",
      "يدوي",
      "محاكاة ضغطات"
     ],
     0,
     "دالة نقية بمدخلات ومخرجات."
    ],
    [
     "اختبارات مش بتشتغل؟",
     [
      "مفيدة",
      "أسرع",
      "بلا فايدة"
     ],
     2,
     "الأتمتة هي القيمة."
    ]
   ],
   "progressKey": "react-v1/testing"
  },
  {
   "title": "هيكل المشروع وأدوات التطوير",
   "goal": "ترتب الملفات وتستخدم أدوات التشخيص.",
   "outcome": "هيكل مجلدات واضح وطريقة فحص.",
   "sections": [
    [
     "الهيكل",
     "مجلد للمكوّنات، ومجلد للـhooks، ومجلد للمنطق (reducers وutils)، ومجلد للأنماط. الترتيب حسب المسؤولية أوضح من الترتيب حسب النوع في المشاريع الصغيرة."
    ],
    [
     "التسمية",
     "ملف لكل مكوّن بنفس اسمه، وملف hooks يبدأ بـuse. الاسم بيسهل البحث والمراجعة. الاتساق أهم من اختيار نمط معين."
    ],
    [
     "الأدوات",
     "React DevTools بتوريك الشجرة والحالة والرسومات. تبويب الأداء بيوريك المكوّنات اللي بتترسم كثير. القياس بيمنع التحسين العشوائي."
    ],
    [
     "الحدود",
     "متقسمش قبل ما تحتاج. مشروع بخمس مكوّنات مش محتاج عشر مجلدات. القسمة بتحل مشكلة حقيقية، مش بتضيف شكل احترافي."
    ]
   ],
   "code": "const structure = {\n  \"src/components\": [\"TaskCard.js\", \"TaskList.js\", \"Header.js\"],\n  \"src/hooks\": [\"useTasks.js\", \"useFetch.js\"],\n  \"src/state\": [\"tasksReducer.js\"],\n  \"src/styles\": [\"app.css\"]\n};\n\nObject.entries(structure).forEach(([dir, files]) => {\n  console.log(dir + \" → \" + files.length + \" ملف\");\n});\n\nconst flat = Object.values(structure).flat();\nconsole.log(\"الإجمالي:\", flat.length);\nconsole.log(\"فيها hook؟\", flat.some(f => f.startsWith(\"use\")));\n\nmount(html`<ul>${Object.keys(structure).map(k => html`<li key=${k}>${k}</li>`)}</ul>`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اقترح مكان لملف useLocalStorage.",
     "hint": "مجلد الـhooks.",
     "solution": "src/hooks/useLocalStorage.js",
     "criteria": "المكان منطقي ومتسق."
    },
    {
     "prompt": "افحص عدد المكوّنات في الهيكل.",
     "hint": "filter على الأسماء.",
     "solution": "flat.filter(f => /^[A-Z]/.test(f)).length",
     "criteria": "العدد مطبوع."
    }
   ],
   "checks": [
    "أقسم حسب المسؤولية.",
    "أستخدم أدوات التشخيص."
   ],
   "questions": [
    [
     "القسمة المبكرة؟",
     [
      "مفيدة دايمًا",
      "مطلوبة",
      "تعقيد بلا فايدة"
     ],
     2,
     "القسمة لمشكلة حقيقية."
    ],
    [
     "DevTools بتفيد في إيه؟",
     [
      "فحص الشجرة والحالة",
      "النشر",
      "الألوان"
     ],
     0,
     "تشخيص مباشر."
    ]
   ],
   "progressKey": "react-v1/structure"
  },
  {
   "title": "البناء والنشر",
   "goal": "تعرف الخطوة بين الكود والتطبيق المنشور.",
   "outcome": "قائمة خطوات نشر واضحة.",
   "sections": [
    [
     "البناء",
     "أدوات مثل Vite بتجمع الملفات، وبتضغطها، وبتنتج ملفات جاهزة للنشر. الناتج ثابت (HTML وJS وCSS) بيتحط على أي استضافة."
    ],
    [
     "البيئة",
     "المتغيرات الحساسة متتحطش في كود الواجهة. أي حاجة في الواجهة بيشوفها المستخدم. المفاتيح تفضل على السيرفر، والواجهة تاخد نتائج بس."
    ],
    [
     "الفحص قبل النشر",
     "ابنِ محليًا، افتح الناتج، واختبر السيناريوهات الأساسية. الفحص بعد النشر وحده بيخلي الأخطاء تظهر للمستخدمين."
    ],
    [
     "التحديث",
     "الملفات بتتسمى ببصمة محتوى لتفادي الكاش القديم. لو الملفات ثابتة الأسماء، المستخدم ممكن يشوف نسخة قديمة. فهم الكاش بيوفر وقت تشخيص."
    ]
   ],
   "code": "const steps = [\n  \"npm run build\",\n  \"افتح dist واختبر\",\n  \"ارفع الملفات على الاستضافة\",\n  \"افحص الرابط الحقيقي\",\n  \"راقب الأخطاء\"\n];\n\nsteps.forEach((s, i) => console.log(i + 1, s));\n\nconst envOk = v => !/key|secret|token/i.test(v);\nconsole.log(\"المتغير آمن؟\", envOk(\"API_URL\"));\nconsole.log(\"المتغير آمن؟\", envOk(\"SECRET_KEY\"));\n\nmount(html`<ol>${steps.map(s => html`<li key=${s}>${s}</li>`)}</ol>`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف خطوة مراجعة الوصول قبل النشر.",
     "hint": "عنصر في المصفوفة.",
     "solution": "steps.push(\"مراجعة الكيبورد والتباين\");",
     "criteria": "الخطوة ظاهرة في القائمة."
    },
    {
     "prompt": "اكتب دالة ترفض أي متغير فيه كلمة secret.",
     "hint": "regex.",
     "solution": "const safe = k => !/secret/i.test(k);",
     "criteria": "المتغيرات الحساسة مرفوضة."
    }
   ],
   "checks": [
    "أبني وأفحص قبل النشر.",
    "مفيش أسرار في الواجهة."
   ],
   "questions": [
    [
     "مفتاح API في كود الواجهة؟",
     [
      "مكشوف للمستخدم",
      "مشفر",
      "آمن"
     ],
     0,
     "أي حد يقدر يقراه."
    ],
    [
     "الفحص بعد النشر كفاية؟",
     [
      "لأ، ابنِ واختبر محليًا",
      "حسب الحجم",
      "أيوه"
     ],
     0,
     "الخطأ بيوصل للمستخدم."
    ]
   ],
   "progressKey": "react-v1/deploy"
  },
  {
   "title": "التأجيل والتحديث غير المستعجل",
   "goal": "تستخدم useDeferredValue وuseTransition.",
   "outcome": "بحث ثقيل بيفضل مستجيب للكتابة.",
   "sections": [
    [
     "المشكلة",
     "قائمة كبيرة مع بحث: كل حرف بيرسم القائمة كلها، فالكتابة بتبان بطيئة. المشكلة مش في الشبكة، في عمل الرسم نفسه."
    ],
    [
     "useDeferredValue",
     "القيمة المؤجلة بتتأخر عن الحالة الفورية. الحقل بيفضل مستجيب، والقائمة بتتحدث بعدين. النمط ده بيحل أغلب حالات البحث."
    ],
    [
     "useTransition",
     "بديل لما التحديث نفسه محتاج علامة انتظار. isPending بيقولك إن فيه تحديث جاري، فتظهر مؤشر خفيف بدون تجميد الحقل."
    ],
    [
     "الحدود",
     "التأجيل مش تسريع، هو إعطاء أولوية. لو الحساب نفسه بطيء جدًا، لازم تقلل العمل أو تقسمه. الأدوات دي بتدير الترتيب مش التكلفة."
    ]
   ],
   "code": "const big = Array.from({ length: 800 }, (_, i) => \"مهمة \" + (i + 1));\n\nfunction App() {\n  const [q, setQ] = React.useState(\"\");\n  const [pending, startTransition] = React.useTransition();\n  const [filter, setFilter] = React.useState(\"\");\n  const deferred = React.useDeferredValue(filter);\n\n  const shown = big.filter(x => x.includes(deferred)).slice(0, 20);\n\n  return html`<div>\n    <input value=${q} onChange=${e => {\n      const v = e.target.value;\n      setQ(v);\n      startTransition(() => setFilter(v));\n    }} placeholder=\"بحث\" aria-label=\"بحث\" />\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>${pending ? \"بنجهز النتائج...\" : shown.length + \" نتيجة\"}</p>\n    <ul>${shown.map(x => html`<li key=${x}>${x}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "استخدم useDeferredValue بدل useTransition.",
     "hint": "قيمة مؤجلة للحقل.",
     "solution": "const deferred = React.useDeferredValue(q); const shown = big.filter(x => x.includes(deferred));",
     "criteria": "الكتابة بقت مستجيبة."
    },
    {
     "prompt": "اعرض مؤشر أثناء الانتظار.",
     "hint": "isPending.",
     "solution": "اعرض نص الانتظار جوه العنصر لما pending يكون true.",
     "criteria": "المؤشر بيظهر وقت الانتقال."
    }
   ],
   "checks": [
    "أؤجل القيمة الثقيلة مش الحقل.",
    "أستخدم المؤشر عند الحاجة."
   ],
   "questions": [
    [
     "useDeferredValue بتسرع الحساب؟",
     [
      "بتلغي",
      "أيوه",
      "لأ، بتأجل"
     ],
     2,
     "بتدير الأولوية فقط."
    ],
    [
     "الأنسب لبحث ثقيل؟",
     [
      "قيمة مؤجلة",
      "حالة إضافية",
      "تأثير"
     ],
     0,
     "الحقل يفضل مستجيب."
    ]
   ],
   "progressKey": "react-v1/deferred"
  },
  {
   "title": "مشروع: التخطيط والبيانات",
   "goal": "تبدأ مشروع مهام بمنطق واضح.",
   "outcome": "reducer وبيانات أولية وحالات معروفة.",
   "sections": [
    [
     "المتطلبات",
     "تطبيق مهام: إضافة، تبديل، حذف، فلترة، بحث، حفظ، عدّاد. نبدأ بالمنطق قبل الواجهة. الواجهة بتتغير، والمنطق بيفضل."
    ],
    [
     "الشكل",
     "المهمة: معرّف، عنوان، تمت، أولوية، وقت. الحالة: قائمة وفلتر ونص بحث. الشكل الواضح بيمنع أخطاء الوصول لاحقًا."
    ],
    [
     "الأفعال",
     "add وtoggle وremove وfilter وsearch. كل فعل بيرجع حالة جديدة بدون تعديل. الأفعال المحدودة بتخلي التتبع والاختبار أسهل."
    ],
    [
     "البداية",
     "ابدأ بثلاث مهام تجريبية. البيانات الأولية بتخليك تشوف المشاكل بسرعة قبل ما تضيف واجهة كاملة."
    ]
   ],
   "code": "const initial = {\n  items: [\n    { id: 1, title: \"مراجعة JSX\", done: true, prio: 2 },\n    { id: 2, title: \"تمارين الحالة\", done: false, prio: 1 },\n    { id: 3, title: \"مشروع صغير\", done: false, prio: 3 }\n  ],\n  filter: \"all\",\n  q: \"\"\n};\n\nfunction reducer(state, a) {\n  switch (a.type) {\n    case \"add\":\n      return { ...state, items: [...state.items, { id: Date.now(), title: a.title, done: false, prio: 1 }] };\n    case \"toggle\":\n      return { ...state, items: state.items.map(i => i.id === a.id ? { ...i, done: !i.done } : i) };\n    case \"remove\":\n      return { ...state, items: state.items.filter(i => i.id !== a.id) };\n    case \"filter\":\n      return { ...state, filter: a.value };\n    case \"search\":\n      return { ...state, q: a.value };\n    default:\n      return state;\n  }\n}\n\nconst s1 = reducer(initial, { type: \"toggle\", id: 2 });\nconsole.log(\"تمت:\", s1.items.filter(i => i.done).length);\nconsole.log(\"الفلتر:\", s1.filter);\n\nmount(html`<ul>${initial.items.map(i => html`<li key=${i.id}>${i.done ? \"✓\" : \"•\"} ${i.title}</li>`)}</ul>`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف فعل clearDone.",
     "hint": "filter على done.",
     "solution": "case \"clearDone\": return { ...state, items: state.items.filter(i => !i.done) };",
     "criteria": "المهام المكتملة بتتشال."
    },
    {
     "prompt": "أضف حقل createdAt للمهمة الجديدة.",
     "hint": "Date.now().",
     "solution": "{ id: Date.now(), title: a.title, done: false, prio: 1, createdAt: Date.now() }",
     "criteria": "الحقل موجود في العنصر."
    }
   ],
   "checks": [
    "أخطط المنطق قبل الواجهة.",
    "كل فعل بيرجع حالة جديدة."
   ],
   "questions": [
    [
     "نبدأ بالواجهة؟",
     [
      "بالأنماط",
      "أيوه",
      "لأ، بالمنطق"
     ],
     2,
     "المنطق أثبت."
    ],
    [
     "عدد الأفعال؟",
     [
      "مفتوح",
      "محدود وواضح",
      "فعل واحد"
     ],
     1,
     "التحديد بيسهل التتبع."
    ]
   ],
   "progressKey": "react-v1/project-plan"
  },
  {
   "title": "مشروع: عرض القائمة",
   "goal": "تعرض المهام بشكل واضح.",
   "outcome": "قائمة فيها الحالة والأولوية.",
   "sections": [
    [
     "العرض",
     "مكوّن للقائمة ومكوّن للعنصر. العنصر بياخد المهمة ودوال الأفعال. التقسيم ده بيخلي كل مكوّن صغير ومقروء."
    ],
    [
     "الحالة الفارغة",
     "قائمة فاضية محتاجة رسالة. الشاشة الفاضية بتحير المستخدم. الرسالة بتفرق بين لا توجد بيانات وبين فلتر مخفي."
    ],
    [
     "الأولوية",
     "رقم أو كلمة. اللون لوحده مش كفاية، لازم نص. الاعتماد على اللون بيمنع فهم المحتوى لبعض المستخدمين."
    ],
    [
     "المفاتيح",
     "key من المعرّف. مع الترتيب أو الفلترة، الفهرس بيخرب الحالة. القاعدة دي بتتكرر لأنها أهم سبب لأخطاء غريبة."
    ]
   ],
   "code": "function Task({ task, onToggle, onRemove }) {\n  return html`<li style=${{ display: \"flex\", gap: \"6px\", alignItems: \"center\", marginBottom: \"4px\" }}>\n    <button onClick=${() => onToggle(task.id)} aria-pressed=${String(task.done)}>${task.done ? \"✓\" : \"○\"}</button>\n    <span style=${{ flex: 1, textDecoration: task.done ? \"line-through\" : \"none\" }}>${task.title}</span>\n    <small>أولوية ${task.prio}</small>\n    <button onClick=${() => onRemove(task.id)} aria-label=\"حذف ${task.title}\">حذف</button>\n  </li>`;\n}\n\nfunction App() {\n  const [items, setItems] = React.useState([\n    { id: 1, title: \"مراجعة\", done: true, prio: 2 },\n    { id: 2, title: \"تمرين\", done: false, prio: 1 }\n  ]);\n  const toggle = id => setItems(l => l.map(i => i.id === id ? { ...i, done: !i.done } : i));\n  const remove = id => setItems(l => l.filter(i => i.id !== id));\n\n  return items.length === 0\n    ? html`<p>مفيش مهام. ضيف مهمة من الشاشة السابقة.</p>`\n    : html`<ul style=${{ listStyle: \"none\", padding: 0 }}>${items.map(t => html`<${Task} key=${t.id} task=${t} onToggle=${toggle} onRemove=${remove} />`)}</ul>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف نص الأولوية ككلمة.",
     "hint": "map من رقم لكلمة.",
     "solution": "const label = { 1: \"منخفضة\", 2: \"متوسطة\", 3: \"عالية\" }[task.prio];",
     "criteria": "الكلمة ظاهرة في العنصر."
    },
    {
     "prompt": "اعرض رسالة مختلفة لو فيه فلتر نشط.",
     "hint": "شرط على الفلتر.",
     "solution": "html`<p>مفيش نتائج للفلتر الحالي</p>`",
     "criteria": "الرسالة بتبان حسب الحالة."
    }
   ],
   "checks": [
    "أقسم القائمة والعنصر.",
    "أعرض رسالة للحالة الفارغة."
   ],
   "questions": [
    [
     "اللون لوحده كافٍ للأولوية؟",
     [
      "لأ، محتاج نص",
      "حسب الشاشة",
      "أيوه"
     ],
     0,
     "الاعتماد على اللون بيضر الوضوح."
    ],
    [
     "key في القائمة؟",
     [
      "العنوان",
      "الفهرس",
      "المعرّف"
     ],
     2,
     "الفهرس بيكسر الحالة."
    ]
   ],
   "progressKey": "react-v1/project-render"
  },
  {
   "title": "مشروع: إضافة مهمة",
   "goal": "تضيف مهمة بنموذج متحكم فيه.",
   "outcome": "نموذج بيرفض الفراغ ويضيف بعد الإرسال.",
   "sections": [
    [
     "النموذج",
     "حقل واحد وزرار. القيمة في الحالة، والإرسال بيتعامل مع الفعل. البساطة دي كافية للبداية وبتتوسع بسهولة."
    ],
    [
     "الرفض",
     "العنوان الفاضي مش مهمة. ارفضه برسالة بدل إضافة عنصر فارغ. التحقق ده بيوفر وقت التنظيف بعدين."
    ],
    [
     "التفريغ",
     "بعد الإضافة، افرّغ الحقل ورجّع التركيز. التفريغ بيقلل الإضافة المكررة بالخطأ. التركيز بيرجع المستخدم للكتابة."
    ],
    [
     "القيمة الأولى",
     "المعرّف من Date.now كافٍ في تطبيق محلي. في تطبيق بسيرفر، الخادم هو مصدر المعرّفات. الاعتماد على الوقت مش دقيق مع الإضافات السريعة."
    ]
   ],
   "code": "function App() {\n  const [items, setItems] = React.useState([]);\n  const [title, setTitle] = React.useState(\"\");\n  const [err, setErr] = React.useState(\"\");\n  const inputRef = React.useRef(null);\n\n  function submit(e) {\n    e.preventDefault();\n    const t = title.trim();\n    if (!t) { setErr(\"اكتب عنوان\"); return; }\n    if (items.some(i => i.title === t)) { setErr(\"المهمة موجودة\"); return; }\n    setItems(l => [...l, { id: l.length + 1, title: t, done: false }]);\n    setTitle(\"\"); setErr(\"\");\n    inputRef.current?.focus();\n  }\n\n  return html`<form onSubmit=${submit}>\n    <input ref=${inputRef} value=${title} onChange=${e => { setTitle(e.target.value); setErr(\"\"); }} placeholder=\"مهمة جديدة\" aria-label=\"مهمة جديدة\" />\n    <button>إضافة</button>\n    ${err ? html`<p style=${{ color: \"#b91c1c\", fontSize: \"12px\" }}>${err}</p>` : null}\n    <ul>${items.map(i => html`<li key=${i.id}>${i.title}</li>`)}</ul>\n  </form>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "امنع إضافة مهمة بنفس العنوان.",
     "hint": "some + trim.",
     "solution": "if (items.some(i => i.title === t)) return;",
     "criteria": "التكرار مرفوض."
    },
    {
     "prompt": "اضغط Enter وأضف بدون الماوس.",
     "hint": "form + submit.",
     "solution": "// زرار type=submit جوه form",
     "criteria": "الإضافة بالكيبورد شغالة."
    }
   ],
   "checks": [
    "أرفض الفراغ.",
    "أفرّغ الحقل وأرجع التركيز."
   ],
   "questions": [
    [
     "عنوان فاضي يتضاف؟",
     [
      "لأ",
      "أيوه",
      "حسب الطول"
     ],
     0,
     "العنصر الفارغ بيوسخ القائمة."
    ],
    [
     "بعد الإضافة؟",
     [
      "أسيب القيمة",
      "أفرّغ وأرجع التركيز",
      "أقفل النموذج"
     ],
     1,
     "أقل أخطاء وأسرع إدخال."
    ]
   ],
   "progressKey": "react-v1/project-add"
  },
  {
   "title": "مشروع: تبديل وحذف",
   "goal": "تحدّث المهام بدون تعديل مباشر.",
   "outcome": "تبديل وحذف بيعملوا رسم صح.",
   "sections": [
    [
     "التبديل",
     "map على القائمة مع نسخة للعنصر المطلوب. العناصر التانية بترجع كما هي. ده أقل تغيير ممكن وأوضح منطق."
    ],
    [
     "الحذف",
     "filter على المعرّف. الحذف بيشيل العنصر من المصفوفة بدون تعديل الأصل. المنطق قصير ومقروء."
    ],
    [
     "التراجع",
     "حذف بدون تأكيد محتاج فرصة تراجع. احتفظ بآخر عنصر محذوف واعرض زرار تراجع لمدة قصيرة. التجربة بتبقى أرحم."
    ],
    [
     "العدّاد",
     "العدد المكتمل والمتبقي محسوب من القائمة، مش مخزن في حالة منفصلة. التخزين المنفصل بيفتح باب التناقض. الاشتقاق أأمن."
    ]
   ],
   "code": "function App() {\n  const [items, setItems] = React.useState([\n    { id: 1, title: \"أ\", done: false },\n    { id: 2, title: \"ب\", done: true }\n  ]);\n  const [last, setLast] = React.useState(null);\n\n  const toggle = id => setItems(l => l.map(i => i.id === id ? { ...i, done: !i.done } : i));\n  const remove = id => setItems(l => { setLast(l.find(i => i.id === id)); return l.filter(i => i.id !== id); });\n  const undo = () => { if (last) { setItems(l => [...l, last]); setLast(null); } };\n\n  const done = items.filter(i => i.done).length;\n\n  return html`<div>\n    <p>مكتمل ${done} من ${items.length}</p>\n    <ul>${items.map(i => html`<li key=${i.id}>\n      <button onClick=${() => toggle(i.id)}>${i.done ? \"✓\" : \"○\"}</button>\n      ${i.title}\n      <button onClick=${() => remove(i.id)}>حذف</button>\n    </li>`)}</ul>\n    ${last ? html`<button onClick=${undo}>تراجع عن حذف ${last.title}</button>` : null}\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف زرار تحديد الكل كمكتمل.",
     "hint": "map + done true.",
     "solution": "setItems(l => l.map(i => ({ ...i, done: true })));",
     "criteria": "كل المهام بتتحدد."
    },
    {
     "prompt": "احسب نسبة الإنجاز.",
     "hint": "قسمة.",
     "solution": "const pct = items.length ? Math.round(done / items.length * 100) : 0;",
     "criteria": "النسبة ظاهرة في الشاشة."
    }
   ],
   "checks": [
    "أستخدم map وfilter للنسخ.",
    "أشتق العدّاد من القائمة."
   ],
   "questions": [
    [
     "العدّاد في حالة منفصلة؟",
     [
      "يفتح باب التناقض",
      "أفضل",
      "أسرع"
     ],
     0,
     "الاشتقاق أأمن."
    ],
    [
     "الحذف بدون تأكيد؟",
     [
      "ممنوع",
      "أفضل دايمًا",
      "مقبول مع تراجع"
     ],
     2,
     "فرصة التراجع بتحمي المستخدم."
    ]
   ],
   "progressKey": "react-v1/project-toggle"
  },
  {
   "title": "مشروع: فلترة وبحث",
   "goal": "تضيف فلتر وبحث مترابطين.",
   "outcome": "قائمة بتتغير حسب الفلتر والنص.",
   "sections": [
    [
     "الاشتقاق",
     "القائمة المعروضة بتتحسب من القائمة الكاملة والفلتر والنص. مفيش حالة مكررة للنتائج. الاشتقاق بيمنع التناقض بين المصدر والنسخة."
    ],
    [
     "البحث",
     "تنظيف النص وتوحيد الحالة (صغير/كبير) قبل المقارنة. البحث البسيط includes كافٍ. البحث المعقد بيحتاج دالة مستقلة قابلة للاختبار."
    ],
    [
     "الترتيب",
     "الفلتر الأول ثم البحث ثم الترتيب. ترتيب الخطوات بيغير الأداء مش النتيجة في معظم الحالات، لكنه بيسهل القراءة."
    ],
    [
     "الملخص",
     "اعرض عدد النتائج. المستخدم لازم يعرف إن الفلتر شغال. بدون الملخص، القائمة الفاضية بتبان كأنها خطأ."
    ]
   ],
   "code": "function App() {\n  const [items] = React.useState([\n    { id: 1, title: \"مراجعة JSX\", done: true },\n    { id: 2, title: \"تمارين الحالة\", done: false },\n    { id: 3, title: \"مراجعة Hooks\", done: false }\n  ]);\n  const [filter, setFilter] = React.useState(\"all\");\n  const [q, setQ] = React.useState(\"\");\n\n  const shown = items\n    .filter(i => filter === \"all\" ? true : filter === \"done\" ? i.done : !i.done)\n    .filter(i => i.title.toLowerCase().includes(q.trim().toLowerCase()))\n    .sort((a, b) => Number(a.done) - Number(b.done));\n\n  return html`<div>\n    <input value=${q} onChange=${e => setQ(e.target.value)} placeholder=\"بحث\" aria-label=\"بحث\" />\n    ${[\"all\", \"done\", \"todo\"].map(f => html`<button key=${f} onClick=${() => setFilter(f)} aria-pressed=${String(filter === f)}>${f}</button>`)}\n    <p>${shown.length} نتيجة</p>\n    <ul>${shown.map(i => html`<li key=${i.id}>${i.done ? \"✓\" : \"•\"} ${i.title}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف فلتر أولوية عالية.",
     "hint": "قيمة رابعة.",
     "solution": "filter === \"high\" ? i.prio === 3 : ...",
     "criteria": "الفلتر بيشتغل مع البحث."
    },
    {
     "prompt": "اعرض رسالة عند صفر نتائج.",
     "hint": "شرط على الطول.",
     "solution": "shown.length === 0 ? html`<p>مفيش نتائج</p>` : list",
     "criteria": "الرسالة بتبان بدل قائمة فاضية."
    }
   ],
   "checks": [
    "أشتق القائمة المعروضة.",
    "أعرض عدد النتائج."
   ],
   "questions": [
    [
     "حالة منفصلة للنتائج؟",
     [
      "مطلوبة",
      "أسرع",
      "بتسبب تناقض"
     ],
     2,
     "الاشتقاق بيمنع التناقض."
    ],
    [
     "البحث بيتعامل مع حالة الحروف؟",
     [
      "بيبوظ",
      "مش مهم",
      "لازم توحيد"
     ],
     2,
     "غير كده نتائج ناقصة."
    ]
   ],
   "progressKey": "react-v1/project-filter"
  },
  {
   "title": "مشروع: الحفظ في المتصفح",
   "goal": "تحفظ المهام وترجعها بعد التحديث.",
   "outcome": "قائمة بتفضل بعد إعادة تحميل الصفحة.",
   "sections": [
    [
     "القراءة الأولى",
     "اقرا من التخزين مرة واحدة عند البداية. لو حطيت القراءة في كل رسم، بتبوّظ التغييرات. القراءة الأولية جزء من تهيئة الحالة."
    ],
    [
     "الكتابة",
     "اكتب في تأثير على القائمة. أي تغيير بيتحفظ تلقائيًا. الفصل ده بيخلي كل مسار تغيير محفوظ بدون تكرار."
    ],
    [
     "الخطأ",
     "التخزين ممكن يرفض (مساحة أو وضع خاص). غلّف القراءة والكتابة في try. الفشل لازم يخلي التطبيق شغال في الذاكرة."
    ],
    [
     "الشكل",
     "خزّن JSON مع إصدار. الإصدار بيسهل الترحيل لو الشكل اتغير. البيانات القديمة بدون إصدار بتصعب الترقية."
    ]
   ],
   "code": "const KEY = \"react-v1/tasks\";\n\nfunction load() {\n  try {\n    const raw = localStorage.getItem(KEY);\n    if (!raw) return [];\n    const data = JSON.parse(raw);\n    return Array.isArray(data.items) ? data.items : [];\n  } catch (e) {\n    console.log(\"فشل القراءة:\", e.message);\n    return [];\n  }\n}\n\nfunction App() {\n  const [items, setItems] = React.useState(load);\n\n  React.useEffect(() => {\n    try {\n      localStorage.setItem(KEY, JSON.stringify({ v: 1, items }));\n      console.log(\"تم الحفظ:\", items.length);\n    } catch (e) {\n      console.log(\"فشل الحفظ:\", e.message);\n    }\n  }, [items]);\n\n  return html`<div>\n    <button onClick=${() => setItems(l => [...l, { id: l.length + 1, title: \"مهمة \" + (l.length + 1), done: false }])}>إضافة</button>\n    <ul>${items.map(i => html`<li key=${i.id}>${i.title}</li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "امسح البيانات بزر مع إعادة تحميل الحالة.",
     "hint": "removeItem + setItems([]).",
     "solution": "localStorage.removeItem(KEY); setItems([]);",
     "criteria": "القائمة بتفضى والبيانات بتتشال."
    },
    {
     "prompt": "أضف إصدار وارفض النسخ الأقدم.",
     "hint": "فحص data.v.",
     "solution": "if (data.v !== 1) return [];",
     "criteria": "النسخ القديمة بتتجاهل."
    }
   ],
   "checks": [
    "أقرا مرة واحدة عند البداية.",
    "أغلّف التخزين في try."
   ],
   "questions": [
    [
     "القراءة في كل رسم؟",
     [
      "مفيدة",
      "بتبوّظ التغييرات",
      "أسرع"
     ],
     1,
     "القراءة الأولية كافية."
    ],
    [
     "التخزين ممكن يفشل؟",
     [
      "أيوه، غلّفه",
      "نادر ومهمل",
      "لأ"
     ],
     0,
     "المساحة والوضع الخاص."
    ]
   ],
   "progressKey": "react-v1/project-persist"
  },
  {
   "title": "مشروع: لوحة أرقام",
   "goal": "تلخص الحالة في لوحة صغيرة.",
   "outcome": "أرقام مشتقة بدون حالة إضافية.",
   "sections": [
    [
     "الاشتقاق",
     "الإجمالي والمكتمل والمتبقي والنسبة كلها من القائمة. أي رقم مخزن بشكل منفصل بيحتاج مزامنة، والمزامنة بتنسى."
    ],
    [
     "العرض",
     "شريط تقدم بسيط بـdiv بعرض نسبي. مع نص النسبة، لأن العرض البصري لوحده مش كفاية. النص بيفيد الجميع."
    ],
    [
     "الأولوية",
     "عدّ المهام العالية بفلتر. الأرقام الصغيرة دي بتعطي إحساس بالتقدم وبتوجه القرار. لوحة بسيطة أفضل من تفاصيل كثيرة."
    ],
    [
     "الأداء",
     "الحسابات دي رخيصة، فمش محتاجة useMemo. تحسين غير مطلوب بيضيف تعقيد. القياس قبل التحسين قاعدة ثابتة."
    ]
   ],
   "code": "function Stats({ items }) {\n  const total = items.length;\n  const done = items.filter(i => i.done).length;\n  const pct = total ? Math.round((done / total) * 100) : 0;\n  const high = items.filter(i => i.prio === 3 && !i.done).length;\n\n  return html`<div style=${{ border: \"1px solid #ddd\", padding: \"8px\", borderRadius: \"6px\" }}>\n    <p style=${{ margin: 0 }}>${done}/${total} مكتمل (${pct}%)</p>\n    <div style=${{ height: \"8px\", background: \"#eee\", borderRadius: \"4px\", margin: \"6px 0\" }}>\n      <div style=${{ width: pct + \"%\", height: \"100%\", background: \"#2563eb\", borderRadius: \"4px\" }}></div>\n    </div>\n    <small>${high} مهمة عالية متبقية · ${total - done} متبقي</small>\n  </div>`;\n}\n\nfunction App() {\n  const items = [\n    { id: 1, title: \"أ\", done: true, prio: 3 },\n    { id: 2, title: \"ب\", done: false, prio: 3 },\n    { id: 3, title: \"ج\", done: false, prio: 1 }\n  ];\n  return html`<div><${Stats} items=${items} /></div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف عدد المهام بدون أولوية.",
     "hint": "filter.",
     "solution": "const none = items.filter(i => !i.prio).length;",
     "criteria": "الرقم ظاهر في اللوحة."
    },
    {
     "prompt": "خلي الشريط يوصل 100% عند الاكتمال الكامل.",
     "hint": "pct + النسبة.",
     "solution": "// pct بيساوي 100 لما كل المهام تخلص",
     "criteria": "الشريط بيكتمل."
    }
   ],
   "checks": [
    "أشتق الأرقام من القائمة.",
    "أضيف نص للنسبة."
   ],
   "questions": [
    [
     "useMemo لكل حساب؟",
     [
      "تحسين غير مبرر",
      "يمنع الأخطاء",
      "مطلوب"
     ],
     0,
     "الحسابات رخيصة."
    ],
    [
     "شريط تقدم بدون نص؟",
     [
      "أسرع",
      "ناقص",
      "كافٍ"
     ],
     1,
     "النص ضروري للوضوح."
    ]
   ],
   "progressKey": "react-v1/project-stats"
  },
  {
   "title": "مشروع: اختبارات المنطق",
   "goal": "تختبر مشروعك بدون واجهة.",
   "outcome": "اختبارات بتغطي الإضافة والفلترة والحفظ.",
   "sections": [
    [
     "التغطية",
     "أهم المسارات: إضافة صحيحة، إضافة مرفوضة، تبديل، حذف، فلترة، بحث. التغطية دي بتمنع أغلب الأخطاء في التطبيقات الصغيرة."
    ],
    [
     "المساعدة",
     "دالة check صغيرة بتطبع نجاح أو فشل. مش محتاج إطار اختبار كامل للتعلم. الفكرة إن الاختبار يتشغل بسهولة."
    ],
    [
     "الحفظ",
     "اختبر التحويل لـJSON والرجوع. الأخطاء في الشكل بتظهر عند إعادة التحميل، والاختبار بيكشفها بدون متصفح."
    ],
    [
     "الاستمرار",
     "كل خطأ حقيقي بيتحول لاختبار. العادة دي بتمنع رجوع نفس الخطأ. القيمة الحقيقية في التكرار مش في الأداة."
    ]
   ],
   "code": "function reducer(state, a) {\n  switch (a.type) {\n    case \"add\": return { ...state, items: [...state.items, { id: state.items.length + 1, title: a.title, done: false }] };\n    case \"toggle\": return { ...state, items: state.items.map(i => i.id === a.id ? { ...i, done: !i.done } : i) };\n    case \"filter\": return { ...state, filter: a.value };\n    default: return state;\n  }\n}\n\nfunction check(label, a, b) {\n  console.log((JSON.stringify(a) === JSON.stringify(b) ? \"✓ \" : \"✗ \") + label);\n}\n\nconst s0 = { items: [], filter: \"all\" };\nconst s1 = reducer(s0, { type: \"add\", title: \"أ\" });\ncheck(\"إضافة واحدة\", s1.items.length, 1);\ncheck(\"تمت false\", s1.items[0].done, false);\nconst s2 = reducer(s1, { type: \"toggle\", id: 1 });\ncheck(\"تبديل\", s2.items[0].done, true);\ncheck(\"الأصل لم يتغير\", s1.items[0].done, false);\nconst round = JSON.parse(JSON.stringify({ v: 1, items: s2.items }));\ncheck(\"JSON رجوع\", round.items[0].done, true);\ncheck(\"فلتر\", reducer(s0, { type: \"filter\", value: \"done\" }).filter, \"done\");\n\nmount(html`<p>شوف الكونسول</p>`);\nconsole.log(\"خلصت\");",
   "tasks": [
    {
     "prompt": "أضف اختبار للبحث.",
     "hint": "دالة بحث نقية.",
     "solution": "check(\"بحث\", search(items, \"مراجعة\").length, 2);",
     "criteria": "الاختبار بيغطي البحث."
    },
    {
     "prompt": "أضف اختبار لعدم تغيير الحالة الأصلية بعد الحذف.",
     "hint": "قارن الطول قبل وبعد.",
     "solution": "check(\"الأصل ثابت\", s1.items.length, 1);",
     "criteria": "الاختبار بينجح."
    }
   ],
   "checks": [
    "أختبر المسارات المهمة.",
    "أختبر الرجوع من JSON."
   ],
   "questions": [
    [
     "إطار اختبار كامل مطلوب للتعلم؟",
     [
      "حسب الحجم",
      "أيوه",
      "لأ"
     ],
     2,
     "دالة check كافية."
    ],
    [
     "الاختبار بعد خطأ حقيقي؟",
     [
      "مضيعة وقت",
      "ممنوع",
      "عادة مفيدة"
     ],
     2,
     "بتمنع الرجوع."
    ]
   ],
   "progressKey": "react-v1/project-tests"
  },
  {
   "title": "أخطاء شائعة في React",
   "goal": "تتعرف على الأخطاء وتتجنبها.",
   "outcome": "قائمة أخطاء مع الحل المختصر.",
   "sections": [
    [
     "الحالة المشتقة",
     "تخزين قيمة ممكن حسابها. النتيجة تناقض بعد أول تحديث. الحل: احسبها في الرسم أو useMemo لو غالية."
    ],
    [
     "التأثيرات",
     "تأثير بيحدث حالة من نفس الحالة، أو مصفوفة اعتماديات ناقصة. النتيجة حلقة أو بيانات قديمة. الحل: اعتماديات صحيحة ومنطق في الحدث."
    ],
    [
     "المفاتيح",
     "الفهرس كمفتاح مع ترتيب أو حذف. الحالة بتتنقل لعنصر تاني. الحل: معرّف ثابت من البيانات."
    ],
    [
     "المراجع",
     "قراءة ref.current في الرسم للتوقعات. القيمة مش بتسبب رسم. الحل: استخدم ref في الأحداث والتأثيرات مش في الحساب المعروض."
    ]
   ],
   "code": "const errors = [\n  [\"حالة مشتقة مخزنة\", \"احسبها في الرسم\"],\n  [\"مصفوفة اعتماديات ناقصة\", \"أضف كل القيم المستخدمة\"],\n  [\"key بالفهرس\", \"استخدم معرّف\"],\n  [\"تعديل الحالة مباشرة\", \"انسخ ثم عدّل\"],\n  [\"تأثير بيحدث نفسه\", \"راجع الاعتماديات\"],\n  [\"قراءة ref في الرسم\", \"استخدمها في حدث أو تأثير\"]\n];\n\nerrors.forEach(([e, fix], i) => console.log(i + 1, e, \"→\", fix));\n\nconst count = errors.filter(([e]) => /key|ref/.test(e)).length;\nconsole.log(\"أخطاء المفاتيح والمراجع:\", count);\n\nmount(html`<ol>${errors.map(([e, f]) => html`<li key=${e}><b>${e}</b> → ${f}</li>`)}</ol>`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اكتب مثال لحالة مشتقة بشكل غلط.",
     "hint": "count في state مع items.",
     "solution": "// setItems ثم setCount بدون مزامنة",
     "criteria": "المثال بيوضح التناقض."
    },
    {
     "prompt": "صلّح مثال key بالفهرس.",
     "hint": "معرّف.",
     "solution": "key=${item.id}",
     "criteria": "الحالة بقت مستقرة."
    }
   ],
   "checks": [
    "أتجنب الحالة المشتقة.",
    "أراجع الاعتماديات."
   ],
   "questions": [
    [
     "الاعتماديات الناقصة؟",
     [
      "ممنوعة",
      "بيانات قديمة",
      "أسرع"
     ],
     1,
     "التأثير بيفضل على قيمة قديمة."
    ],
    [
     "قراءة ref في الرسم؟",
     [
      "صحيحة",
      "مصدر لبس",
      "مطلوبة"
     ],
     1,
     "التغيير مش بيرسم."
    ]
   ],
   "progressKey": "react-v1/pitfalls"
  },
  {
   "title": "مراجعة شاملة",
   "goal": "تراجع المفاهيم الأساسية بسرعة.",
   "outcome": "خريطة ذهنية لكل ما تعلمته.",
   "sections": [
    [
     "الأساسيات",
     "JSX، المكوّنات، الخصائص، الحالة، الأحداث، القوائم، النماذج. كلها بتشتغل مع بعض في أي واجهة، وكلها بنفس القواعد."
    ],
    [
     "البيانات",
     "useState وuseReducer للتحديث، والسياق للمشاركة. الاختيار حسب التعقيد ومصدر الحقيقة. مصدر واحد بيقلل الأخطاء."
    ],
    [
     "الجانب",
     "useEffect للشبكة والتخزين والمستمعات، مع التنظيف. useRef للقيم والـDOM. التأثير مش مكان لمنطق الفعل."
    ],
    [
     "التحسين",
     "useMemo وuseCallback وmemo عند الحاجة المقاسة. التأجيل بـuseDeferredValue للبحث الثقيل. القياس قبل التحسين دايمًا."
    ]
   ],
   "code": "const map = {\n  \"الحالة\": [\"useState\", \"useReducer\"],\n  \"البيانات المشتركة\": [\"createContext\", \"useContext\"],\n  \"الجانب\": [\"useEffect\", \"useRef\"],\n  \"الأداء\": [\"memo\", \"useMemo\", \"useCallback\", \"useDeferredValue\"]\n};\n\nObject.entries(map).forEach(([k, v]) => console.log(k + \": \" + v.join(\", \")));\nconst total = Object.values(map).reduce((n, v) => n + v.length, 0);\nconsole.log(\"عدد الأدوات:\", total);\n\nmount(html`<ul>${Object.keys(map).map(k => html`<li key=${k}><b>${k}</b>: ${map[k].join(\" · \")}</li>`)}</ul>`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "اختر الأداة لحالة معقدة بأفعال كثيرة.",
     "hint": "reducer.",
     "solution": "useReducer",
     "criteria": "الاختيار مبرر."
    },
    {
     "prompt": "اختر الأداة لمشاركة اللغة في تطبيق كامل.",
     "hint": "context.",
     "solution": "createContext + useContext",
     "criteria": "الاختيار مبرر."
    }
   ],
   "checks": [
    "أعرف متى أستخدم كل hook.",
    "أراجع الأداء بالقياس."
   ],
   "questions": [
    [
     "useMemo للحسابات الرخيصة؟",
     [
      "يمنع الأخطاء",
      "غير مبرر",
      "مطلوب"
     ],
     1,
     "التعقيد بلا فايدة."
    ],
    [
     "السياق للبيانات العامة؟",
     [
      "للشبكة فقط",
      "لأ",
      "أيوه"
     ],
     2,
     "مناسب للقيم قليلة التغيير."
    ]
   ],
   "progressKey": "react-v1/review"
  },
  {
   "title": "المشروع النهائي",
   "goal": "تبني تطبيق كامل بكل ما تعلمته.",
   "outcome": "تطبيق مهام بكل المزايا واختبارات.",
   "sections": [
    [
     "المطلوب",
     "تطبيق مهام كامل: إضافة، تبديل، حذف مع تراجع، فلتر، بحث، حفظ، لوحة أرقام، واختبارات للمنطق. استخدم reducer للبيانات وحده."
    ],
    [
     "الخطوات",
     "المنطق أولًا مع اختبارات، بعدين الواجهة، بعدين الحفظ، وأخيرًا المراجعة بالكيبورد والتباين. الترتيب ده بيقلل إعادة العمل."
    ],
    [
     "المراجعة",
     "افحص: قائمة فاضية، عنوان فاضي، بيانات قديمة في التخزين، إضافة سريعة متكررة، عرض 390px. الأخطاء بتظهر في الحالات دي."
    ],
    [
     "التسليم",
     "سلّم الملفات مع وصف قصير: ما بنيته، وما تعلمته، وما تعرفه الخطوة التالية. الوصف القصير جزء من العمل، مش زيادة."
    ]
   ],
   "code": "const brief = [\n  \"منطق reducer واختباراته\",\n  \"واجهة القائمة والنموذج\",\n  \"فلتر وبحث ولوحة أرقام\",\n  \"حفظ في التخزين مع إصدار\",\n  \"مراجعة الكيبورد و390px\"\n];\n\nfunction App() {\n  const [done, setDone] = React.useState([]);\n  const toggle = i => setDone(d => d.includes(i) ? d.filter(x => x !== i) : [...d, i]);\n  const pct = Math.round((done.length / brief.length) * 100);\n\n  return html`<div>\n    <h3 style=${{ margin: \"0 0 6px\" }}>قائمة التسليم</h3>\n    <p style=${{ fontSize: \"12px\", color: \"#555\" }}>${pct}% مكتمل</p>\n    <ul style=${{ paddingInlineStart: \"18px\" }}>${brief.map((b, i) => html`<li key=${b} style=${{ textDecoration: done.includes(i) ? \"line-through\" : \"none\" }}>\n      <label><input type=\"checkbox\" checked=${done.includes(i)} onChange=${() => toggle(i)} /> ${b}</label>\n    </li>`)}</ul>\n  </div>`;\n}\n\nmount(html`<${App} />`);\nconsole.log(\"جاهز\");",
   "tasks": [
    {
     "prompt": "أضف خطوة اختبار الحالة الفارغة.",
     "hint": "عنصر في المصفوفة.",
     "solution": "\"اختبار الحالة الفارغة\"",
     "criteria": "الخطوة ظاهرة في القائمة."
    },
    {
     "prompt": "اكتب وصف التسليم في ثلاث جمل.",
     "hint": "ما بنيته، ما تعلمته، الخطوة التالية.",
     "solution": "// ثلاث جمل واضحة بدون مبالغة",
     "criteria": "الوصف موجز ومحدد."
    }
   ],
   "checks": [
    "أبدأ بالمنطق والاختبارات.",
    "أراجع الحالات الحدية."
   ],
   "questions": [
    [
     "الترتيب الأفضل للبناء؟",
     [
      "تصميم ثم بيانات",
      "واجهة ثم منطق",
      "منطق ثم واجهة"
     ],
     2,
     "المنطق أساس ثابت."
    ],
    [
     "وصف التسليم؟",
     [
      "ممنوع",
      "جزء من العمل",
      "زيادة"
     ],
     1,
     "بيوضح ما تم."
    ]
   ],
   "progressKey": "react-v1/project-final"
  }
 ],
 "exam": [
  [
   "المكوّن في React إيه؟",
   [
    "دالة بترجع شكل",
    "كائن بيانات",
    "ملف HTML"
   ],
   0,
   "الدوال هي وحدة البناء الأساسية."
  ],
  [
   "اسم المكوّن يبدأ بحرف كبير ليه؟",
   [
    "عشان يفرق عن وسم HTML",
    "للترتيب",
    "للأداء"
   ],
   0,
   "الفرق ده أساسي في التحويل."
  ],
  [
   "props قابلة للتعديل جوه المكوّن؟",
   [
    "لو const",
    "أيوه",
    "لأ، للقراءة بس"
   ],
   2,
   "الملكية للأب."
  ],
  [
   "children بتيجي منين؟",
   [
    "من المحتوى بين الوسمين",
    "من props.name",
    "من الحالة"
   ],
   0,
   "أي محتوى جوه المكوّن."
  ],
  [
   "items.length && <ul> وlength = 0؟",
   [
    "بيتعرض 0",
    "مفيش حاجة",
    "خطأ"
   ],
   0,
   "الصفر قيمة تُعرض في الشكل."
  ],
  [
   "key بيفيد في إيه؟",
   [
    "تحديد هوية العنصر",
    "التنسيق",
    "الترتيب الأبجدي"
   ],
   0,
   "بيخلي React يعرف اللي اتغير."
  ],
  [
   "onClick بتاخد إيه؟",
   [
    "بولين",
    "دالة",
    "نص كود"
   ],
   1,
   "دالة جاهزة أو سهمية."
  ],
  [
   "setN ثم طباعة n في نفس الدالة؟",
   [
    "undefined",
    "القيمة القديمة",
    "القيمة الجديدة"
   ],
   1,
   "الرسم التالي هو اللي بيشوفها."
  ],
  [
   "التعديل المباشر على الحالة؟",
   [
    "مش مضمون ومش بيرسم صح",
    "أسرع",
    "شغال"
   ],
   0,
   "React بيقارن بالمرجع."
  ],
  [
   "مكوّنين محتاجين نفس البيانات؟",
   [
    "كل واحد نسخة",
    "الحالة في الأب المشترك",
    "localStorage"
   ],
   1,
   "مصدر واحد للحقيقة."
  ],
  [
   "حقل بـvalue بدون onChange؟",
   [
    "أسرع",
    "شغال",
    "بيبقى للقراءة بس"
   ],
   2,
   "React هيحذرك."
  ],
  [
   "نسيان preventDefault في onSubmit؟",
   [
    "مفيش مشكلة",
    "النموذج بيتقفل",
    "الصفحة بتعمل reload"
   ],
   2,
   "السلوك الافتراضي بيروح للسيرفر."
  ],
  [
   "useEffect بتتنفذ إمتى؟",
   [
    "قبل الرسم",
    "بعد الرسم",
    "وقت الاستيراد"
   ],
   1,
   "ده اللي بيخليها آمنة للـDOM."
  ],
  [
   "مصفوفة فاضية معناها؟",
   [
    "كل رسم",
    "مرة واحدة",
    "أبدًا"
   ],
   1,
   "بعد أول رسم بس."
  ],
  [
   "دالة التنظيف بتتنفذ إمتى؟",
   [
    "مرة واحدة",
    "قبل كل تشغيل وبعد الإزالة",
    "أبدًا"
   ],
   1,
   "قبل النسخة الجديدة وبعد الإزالة."
  ],
  [
   "التحديث بعد إزالة المكوّن؟",
   [
    "مطلوب",
    "أسرع",
    "مشكلة لازم تتجنب"
   ],
   2,
   "بيسبب تحذيرات وأخطاء."
  ],
  [
   "تلات متغيرات منفصلة للتحميل والخطأ؟",
   [
    "أسرع",
    "ممكن تتناقض",
    "أفضل"
   ],
   1,
   "حالة واحدة أوضح."
  ],
  [
   "رد قديم وصل بعد الجديد؟",
   [
    "أسرع",
    "مفيش مشكلة",
    "بيعرض بيانات غلط"
   ],
   2,
   "لازم إلغاء أو تمييز."
  ],
  [
   "تغيير ref.current بيعيد الرسم؟",
   [
    "لأ",
    "أحيانًا",
    "أيوه"
   ],
   0,
   "ده الفرق الأساسي عن useState."
  ],
  [
   "قيمة بتظهر في الشكل ومخزنة في ref؟",
   [
    "الواجهة مش هتتحدث",
    "أسرع",
    "شغال"
   ],
   0,
   "لازم تكون حالة."
  ],
  [
   "الـreducer لازم يكون؟",
   [
    "نقي بلا آثار",
    "async",
    "بيعدل الحالة مباشرة"
   ],
   0,
   "النقاء بيسهل الاختبار."
  ],
  [
   "فعل غير معروف؟",
   [
    "نمسح الحالة",
    "خطأ",
    "نرجع الحالة كما هي"
   ],
   2,
   "الحماية الافتراضية."
  ],
  [
   "useMemo بتمنع الرسم؟",
   [
    "أحيانًا",
    "لأ، بتحفظ حساب",
    "أيوه"
   ],
   1,
   "الرسم بيحصل، الحساب بيتوفّر."
  ],
  [
   "useCallback بتمنع الرسم؟",
   [
    "أحيانًا",
    "لأ، بتحفظ مرجع الدالة",
    "أيوه"
   ],
   1,
   "المكسب في ثبات المرجع."
  ],
  [
   "custom hook بيشارك الحالة بين مكوّنين؟",
   [
    "أيوه",
    "لو useState",
    "لأ، كل استخدام مستقل"
   ],
   2,
   "المشاركة تحتاج رفع أو Context."
  ],
  [
   "Context بديل عن كل props؟",
   [
    "للحالة المحلية",
    "أيوه",
    "لأ، للقيم العامة"
   ],
   2,
   "المحلي يفضل props."
  ],
  [
   "قيمة كائن جديد كل رسم؟",
   [
    "أسرع",
    "مفيش مشكلة",
    "بتعيد رسم كل المستهلكين"
   ],
   2,
   "المرجع بيتغير كل رسم."
  ],
  [
   "Provider بيمرر إيه؟",
   [
    "state وdispatch",
    "ملفات",
    "الـDOM"
   ],
   0,
   "القيمة اللي بيتحددها."
  ],
  [
   "portal بيغير مكان الحدث في الشجرة؟",
   [
    "لأ، الشجرة المنطقية زي ما هي",
    "أيوه",
    "بيلغي الأحداث"
   ],
   0,
   "الـContext والأحداث بتفضل شغالة."
  ],
  [
   "Error Boundary بيلتقط أخطاء الأحداث؟",
   [
    "أيوه",
    "لأ",
    "لو async"
   ],
   1,
   "الأحداث محتاجة try/catch."
  ],
  [
   "Suspense بيعمل إيه؟",
   [
    "بيسرع",
    "بيلغي الطلب",
    "بيعرض بديل أثناء التحميل"
   ],
   2,
   "الانتظار بيبقى مرئي."
  ],
  [
   "ليه روابط بدل أزرار؟",
   [
    "أجمل",
    "فتح في تاب وحفظ الرابط",
    "أسرع"
   ],
   1,
   "سلوك المتصفح المتوقع."
  ],
  [
   "قيمة المعرّف من الرابط نوعها؟",
   [
    "نص",
    "بولين",
    "رقم"
   ],
   0,
   "لازم تحويل لو محتاج رقم."
  ],
  [
   "الحماية في الواجهة كفاية؟",
   [
    "أيوه",
    "لأ، لازم على السيرفر",
    "حسب الحجم"
   ],
   1,
   "الواجهة ممكن تتخطى."
  ],
  [
   "style في React بأسماء إيه؟",
   [
    "kebab-case",
    "نصوص",
    "camelCase"
   ],
   2,
   "backgroundColor مش background-color."
  ],
  [
   "نمط مرن بلا props كتير؟",
   [
    "props كتير",
    "Context دايmًا",
    "children أو render prop"
   ],
   2,
   "التركيب بيقلل الواجهة."
  ],
  [
   "input type=file متحكم فيه؟",
   [
    "أيوه",
    "لأ، ممنوع",
    "اختياري"
   ],
   1,
   "المتصفح بيمنع تحديد القيمة."
  ],
  [
   "التحقق في الواجهة كفاية؟",
   [
    "حسب الحقل",
    "أيوه",
    "لأ، الخادم ضروري"
   ],
   2,
   "الواجهة ممكن تتخطى."
  ],
  [
   "div كزرار؟",
   [
    "شغال بالكيبورد",
    "ممنوع",
    "محتاج كود كامل"
   ],
   2,
   "button أوفر وأأمن."
  ],
  [
   "key بالفهرس مع العكس؟",
   [
    "مثالي",
    "أسرع",
    "بيلخبط الحالة"
   ],
   2,
   "الحالة بتتنقل لعنصر تاني."
  ],
  [
   "التعديل المباشر بيرسم؟",
   [
    "دايمًا",
    "مش مضمون",
    "أسرع"
   ],
   1,
   "المرجع مش بيتغير."
  ],
  [
   "تلات setState في حدث واحد؟",
   [
    "رسم واحد",
    "تلات رسومات",
    "ولا رسم"
   ],
   0,
   "React بيجمع التحديثات."
  ],
  [
   "حفظ بعد كل تغيير من أماكن كتير؟",
   [
    "في كل حدث",
    "تأثير على القيمة",
    "لا شيء"
   ],
   1,
   "التأثير بيغطي المسارات."
  ],
  [
   "الـhook بيمنع تحديث مكوّن مش موجود؟",
   [
    "لأ",
    "المكوّن مسؤول",
    "أيوه بالتنظيف"
   ],
   2,
   "الإلغاء جوه الـhook."
  ],
  [
   "الذاكرة المؤقتة في useState؟",
   [
    "مثالية",
    "أسرع",
    "بتدي نسخة لكل مكوّن"
   ],
   2,
   "المشاركة تحتاج موقع مشترك."
  ],
  [
   "أسرع اختبار لمنطق الحالة؟",
   [
    "يدوي",
    "الـreducer مباشرة",
    "محاكاة ضغطات"
   ],
   1,
   "دالة نقية بمدخلات ومخرجات."
  ],
  [
   "القسمة المبكرة؟",
   [
    "مطلوبة",
    "تعقيد بلا فايدة",
    "مفيدة دايمًا"
   ],
   1,
   "القسمة لمشكلة حقيقية."
  ],
  [
   "مفتاح API في كود الواجهة؟",
   [
    "مشفر",
    "مكشوف للمستخدم",
    "آمن"
   ],
   1,
   "أي حد يقدر يقراه."
  ],
  [
   "useDeferredValue بتسرع الحساب؟",
   [
    "لأ، بتأجل",
    "أيوه",
    "بتلغي"
   ],
   0,
   "بتدير الأولوية فقط."
  ],
  [
   "نبدأ بالواجهة؟",
   [
    "لأ، بالمنطق",
    "بالأنماط",
    "أيوه"
   ],
   0,
   "المنطق أثبت."
  ],
  [
   "اللون لوحده كافٍ للأولوية؟",
   [
    "أيوه",
    "لأ، محتاج نص",
    "حسب الشاشة"
   ],
   1,
   "الاعتماد على اللون بيضر الوضوح."
  ],
  [
   "عنوان فاضي يتضاف؟",
   [
    "حسب الطول",
    "لأ",
    "أيوه"
   ],
   1,
   "العنصر الفارغ بيوسخ القائمة."
  ],
  [
   "العدّاد في حالة منفصلة؟",
   [
    "أفضل",
    "يفتح باب التناقض",
    "أسرع"
   ],
   1,
   "الاشتقاق أأمن."
  ],
  [
   "حالة منفصلة للنتائج؟",
   [
    "أسرع",
    "مطلوبة",
    "بتسبب تناقض"
   ],
   2,
   "الاشتقاق بيمنع التناقض."
  ],
  [
   "القراءة في كل رسم؟",
   [
    "أسرع",
    "مفيدة",
    "بتبوّظ التغييرات"
   ],
   2,
   "القراءة الأولية كافية."
  ],
  [
   "useMemo لكل حساب؟",
   [
    "تحسين غير مبرر",
    "يمنع الأخطاء",
    "مطلوب"
   ],
   0,
   "الحسابات رخيصة."
  ],
  [
   "إطار اختبار كامل مطلوب للتعلم؟",
   [
    "لأ",
    "أيوه",
    "حسب الحجم"
   ],
   0,
   "دالة check كافية."
  ],
  [
   "الاعتماديات الناقصة؟",
   [
    "ممنوعة",
    "أسرع",
    "بيانات قديمة"
   ],
   2,
   "التأثير بيفضل على قيمة قديمة."
  ],
  [
   "useMemo للحسابات الرخيصة؟",
   [
    "مطلوب",
    "يمنع الأخطاء",
    "غير مبرر"
   ],
   2,
   "التعقيد بلا فايدة."
  ],
  [
   "الترتيب الأفضل للبناء؟",
   [
    "تصميم ثم بيانات",
    "واجهة ثم منطق",
    "منطق ثم واجهة"
   ],
   2,
   "المنطق أساس ثابت."
  ],
  [
   "إيه أول خطوة قبل تحسين أداء واجهة React؟",
   [
    "إضافة memo لكل مكوّن",
    "تقسيم الملفات",
    "قياس الرسومات وتحديد المكوّن البطيء"
   ],
   2,
   "القياس قبل التحسين بيمنع شغل بلا فايدة."
  ],
  [
   "الحالة في تطبيق React الأفضل تكون؟",
   [
    "موزعة على متغيرات كتير",
    "في مكان واحد وتُشتق منها القيم",
    "في الـDOM"
   ],
   1,
   "مصدر واحد للحقيقة بيمنع التناقض."
  ],
  [
   "مصفوفة الاعتماديات في useEffect؟",
   [
    "تفضل فاضية دايمًا",
    "تحتوي كل قيمة خارجية مستخدمة",
    "تحتوي المتغيرات المحلية"
   ],
   1,
   "النقص بيسبب بيانات قديمة."
  ],
  [
   "متى تستخدم useReducer بدل useState؟",
   [
    "دايمًا",
    "للقيم البسيطة",
    "لما الأفعال كتير والانتقالات معقدة"
   ],
   2,
   "التعقيد بيستفيد من الأفعال الواضحة."
  ],
  [
   "السياق (context) مناسب لإيه؟",
   [
    "طلبات الشبكة",
    "كل حالة محلية",
    "قيم يقرأها كثير من المكوّنات"
   ],
   2,
   "بيقلل تمرير الخصائص الطويل."
  ],
  [
   "key في قائمة مبنية من بيانات؟",
   [
    "معرّف ثابت من العنصر",
    "الفهرس",
    "العنوان المكرر"
   ],
   0,
   "الفهرس بيكسر حالة العناصر."
  ],
  [
   "أفضل مكان لمنطق الحفظ بعد فعل مستخدم؟",
   [
    "في تأثير على كل حالة",
    "في معالج الحدث",
    "في الرسم"
   ],
   1,
   "الحدث أوضح وأقل رسومات."
  ],
  [
   "قراءة الحالة فورًا بعد setState؟",
   [
    "بترجع القيمة القديمة في نفس التنفيذ",
    "خطأ",
    "بترجع القيمة الجديدة"
   ],
   0,
   "التحديث بيظهر في الرسم التالي."
  ],
  [
   "لتحديث متكرر بناءً على القيمة السابقة؟",
   [
    "setState(x + 1) ثلاث مرات",
    "تعديل مباشر",
    "setState(x => x + 1)"
   ],
   2,
   "الصيغة الدالية بتاخد أحدث قيمة."
  ],
  [
   "النسخة السطحية للكائن؟",
   [
    "بتنسخ كل المستويات",
    "مش موجودة",
    "بتشارك الكائنات الداخلية"
   ],
   2,
   "لازم تنسخ المستوى الداخلي لو عدلته."
  ],
  [
   "طلبات الشبكة داخل useEffect محتاجة إيه؟",
   [
    "لا شيء",
    "تأخير ثابت",
    "إلغاء في التنظيف"
   ],
   2,
   "منع تحديث مكوّن اتشال."
  ],
  [
   "الإلغاء في fetch بيتم بـ؟",
   [
    "AbortController",
    "try فقط",
    "clearTimeout"
   ],
   0,
   "الإشارة بتلغي الطلب."
  ],
  [
   "قيمة محسوبة من غير حالة؟",
   [
    "لازم useEffect",
    "تحتاج useMemo لو غالية",
    "لازم useState"
   ],
   1,
   "الحساب الرخيص مباشرة في الرسم."
  ],
  [
   "متى useCallback بيفيد؟",
   [
    "دايمًا",
    "في الأحداث البسيطة",
    "لما الدالة بتتبعت لمكوّن محسّن بـmemo"
   ],
   2,
   "المرجع الثابت بيمنع رسم زيادة."
  ],
  [
   "أفضل طريقة لعرض HTML من مصدر غير موثوق؟",
   [
    "وضعه في href",
    "تنظيفه أو تجنب dangerouslySetInnerHTML",
    "استخدامه دايmًا"
   ],
   1,
   "خطر XSS حقيقي."
  ],
  [
   "بوابة (portal) بتفيد في إيه؟",
   [
    "تحسين الشبكة",
    "تقسيم الملفات",
    "عرض طبقة فوق الشجرة (modal)"
   ],
   2,
   "بتخرج من تنسيق الأب."
  ],
  [
   "Error Boundary بتغطي إيه؟",
   [
    "أخطاء الأحداث",
    "أخطاء الرسم في المكوّنات",
    "أخطاء الشبكة التلقائية"
   ],
   1,
   "لازم try في الأحداث."
  ],
  [
   "React.lazy وSuspense؟",
   [
    "بديل للسياق",
    "تحسين الحالة",
    "تحميل عند الطلب مع حالة انتظار"
   ],
   2,
   "بتقلل الحزمة الأولى."
  ],
  [
   "إمتى تحتاج مكتبة توجيه؟",
   [
    "لما يكون فيه أكتر من شاشة وحالة في الرابط",
    "دايمًا",
    "للمشاريع الصغيرة"
   ],
   0,
   "الرابط بيمثل الحالة."
  ],
  [
   "الاختبار الأنسب للبداية؟",
   [
    "اختبار يدوي فقط",
    "محاكاة كاملة للمتصفح",
    "دالة نقية بترجع قيمة"
   ],
   2,
   "المدخلات والمخرجات واضحة."
  ],
  [
   "أهم سبب لبطء الكتابة في بحث على قائمة كبيرة؟",
   [
    "الشبكة",
    "حجم الخط",
    "رسم القائمة كلها مع كل حرف"
   ],
   2,
   "الحل تأجيل أو تقليل العمل."
  ],
  [
   "useDeferredValue بتعمل إيه؟",
   [
    "بتأجل قيمة مش مستعجلة",
    "بتلغي الحالة",
    "بتسرع الحساب"
   ],
   0,
   "أولوية للتفاعل الفوري."
  ],
  [
   "البيانات الجاية من localStorage؟",
   [
    "موثوقة دايمًا",
    "تحتاج تحقق زي أي مصدر خارجي",
    "مشفرة"
   ],
   1,
   "ممكن تكون قديمة أو معدلة."
  ],
  [
   "أفضل ترتيب لبناء مشروع جديد؟",
   [
    "تصميم فقط",
    "منطق واختبارات ثم واجهة",
    "واجهة ثم منطق"
   ],
   1,
   "المنطق أساس ثابت."
  ],
  [
   "النموذج اللي بيرفض الفراغ بيمنع إيه؟",
   [
    "التنسيق",
    "الأداء",
    "عناصر فاضية في البيانات"
   ],
   2,
   "التحقق جزء من المنطق."
  ],
  [
   "رسائل التحقق الجاية من الخادم؟",
   [
    "تتحول لكود",
    "تتجاهل",
    "تتعرض للمستخدم"
   ],
   2,
   "الخادم مصدر حقيقة للقواعد."
  ],
  [
   "aria-live بتفيد في إيه؟",
   [
    "إعلان تحديث للمستخدم",
    "تغيير الألوان",
    "تحسين الأداء"
   ],
   0,
   "مهم للمحتوى الديناميكي."
  ],
  [
   "إضافة sandbox للـiframe في معاينة؟",
   [
    "بتحل كل المشاكل",
    "بتقيد الوصول للـDOM من الأب",
    "بتسرع التحميل"
   ],
   1,
   "التقييد بيمنع التحقق من الناتج."
  ],
  [
   "أفضل قياس لأداء قائمة طويلة؟",
   [
    "تقسيم القائمة أو نافذة عرض",
    "تكبير الخط",
    "إضافة أنيميشن"
   ],
   0,
   "العمل المطلوب بيقل."
  ],
  [
   "إيه اللي يخلي الحالة تتغير بدون رسم متوقع؟",
   [
    "تعديل الكائن الموجود",
    "نسخة جديدة",
    "setState جديد"
   ],
   0,
   "المرجع نفسه مش بيتغير."
  ]
 ]
};
