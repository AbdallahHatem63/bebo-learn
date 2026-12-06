/* واجهة كورس الباك إند: نفس نمط course-ui.js بتاع HTML، وبتشتغل مع NX_BACKEND_COURSE. */
(function(){
 const C = window.NX_BACKEND_COURSE;
 C.sources = (C.sources || []).map(function (s) { return Array.isArray(s) ? s : [s.label || s.name || s.title || "", s.url || ""]; });
 if (!C) return;
 const number = n => new Intl.NumberFormat("ar-EG").format(n);
 const taskCount = C.lessons.reduce((n, l) => n + l.tasks.length, 0);
 LANGS.backend = { ...LANGS.backend, name: (LANGS.backend && LANGS.backend.name) || "Backend · Node وExpress وSQL", v: 1, lessons: C.lessons.map(l => [l.title, l.sections.map(s => s.join('\n')).join('\n'), l.code, l.tasks[0].prompt]), courseTitle: C.title };
 QUIZ.backend = C.lessons.map(l => l.questions);

 function shell(fid, body) {
  const f = fieldOf(fid);
  const note = window.NXLessonLocale?.note();
  return `${nav()}<div class="foundation" data-nx-content dir="rtl" lang="${window.NXLessonLocale?.active() || 'ar-eg'}" style="--ac:${f.c}">${note ? `<p class="study-success">${esc(note)}</p>` : ''}${body}</div>`;
 }
 function back(fid) { return `<div class="crumbs"><a class="back" href="#/l/${fid}/backend">→ خطة كورس الباك إند</a></div>`; }
 function code(s) { return `<pre class="study-code" dir="ltr"><code>${esc(s)}</code></pre>`; }
 function sources() { return `<details class="study-card"><summary>مراجع الكورس للقراءة الإضافية</summary><p>الشرح مكتوب للمبتدئ هنا، والمراجع دي للتأكد والتوسع، مش مطلوب تخلصها قبل ما تبدأ.</p>${C.sources.map(([n, u]) => `<p><a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a></p>`).join("")}</details>`; }
 function openInEditor(l) {
  // المحرر بوضع html: المثال جواه style + markup، فبيشتغل زي ما هو.
  return () => window.NXEditor?.open("js", l.code);
 }

 window.NXLoadBackend = function () {
  if (window.NX_BACKEND_COURSE) return Promise.resolve();
  return new Promise((resolve, reject) => {
   const s = document.createElement("script");
   s.src = "backend-course.js?v=1";
   s.onload = resolve;
   s.onerror = () => { s.remove(); reject(Error("course load failed")); };
   document.head.appendChild(s);
  }).then(() => {
   const u = document.createElement("script");
   u.src = "backend-course-ui.js?v=1";
   document.head.appendChild(u);
  });
 };

 window.nxBackendLang = function (fid) {
  const done = langDone("backend");
  let next = C.lessons.findIndex((l, i) => !P.lessons[lk("backend", i)]);
  if (next < 0) next = 0;
  const ex = P.exams[vk("backend")];
  app.innerHTML = shell(fid, `<div class="crumbs"><a class="back" href="#/f/${fid}">→ مسار الويب</a></div><header class="study-intro"><span class="badge">Backend · كورس متصل</span><h1>${C.title}</h1><p class="sub">${C.description}</p><p>محتاج تكون خلصت أساسيات JavaScript الأول، والكورس ده بيكمّل عليها. كل درس فيه فهم، مثال شغال، تمرينين، وسؤالين للتثبيت.</p><div class="study-facts"><span>${number(C.lessons.length)} درسًا</span><span>${number(taskCount)} تمرينًا</span><span>مثال شغال في كل درس</span><span>امتحان ${number(C.exam.length)} سؤالًا</span></div><a class="cta" href="#/l/${fid}/backend/${next + 1}">${done ? 'كمّل خطوتك الجاية' : 'ابدأ من أول درس'} ←</a></header>
  <section class="study-card"><h2>هتقدر تعمل إيه بعد الباك إند؟</h2><p>تبني API كامل: سيرفر Node وExpress، مسارات وmiddleware، REST، قاعدة بيانات SQL بعلاقات وفهارس، مصادقة وجلسات وتوكنات، رفع ملفات، أخطاء ولوغات، اختبارات، ونشر. وتسلّم مشروع API موثق شغال على رابط.</p><h3>تذاكر إزاي من غير ما تتوه؟</h3><ol><li>اقرأ هدف الدرس، وبعدها الشرح بالترتيب.</li><li>شوف المثال وغيّر فيه، وشوف الفرق في المعاينة.</li><li>حل التمرينين قبل فتح التلميح والحل.</li><li>جاوب سؤالَي التثبيت. لو غلطت اقرأ التفسير.</li></ol><p class="muted">التقدم محفوظ بحسابك بمفاتيح مستقلة عن كورسات HTML وCSS وJS وReact.</p></section>
  <p>${done} من ${C.lessons.length} درسًا مكتملًا.</p><div class="steps">${C.lessons.map((l, i) => `<a class="rm ${P.lessons[lk('backend', i)] ? 'is-done' : ''}" href="#/l/${fid}/backend/${i + 1}"><span class="order">${P.lessons[lk('backend', i)] ? '✓' : i + 1}</span><span class="info"><span class="lname">${esc(l.title)}</span><span class="why">${esc(l.goal)}</span></span><span class="go">افتح</span></a>`).join("")}</div>
  <section class="study-card"><h2>امتحان كورس الباك إند</h2><p>${number(C.exam.length)} سؤالًا، النجاح من ٨٠٪. لازم تخلص أسئلة تثبيت كل الدروس، وتبني المشروع وتراجعه. الأسئلة لا تصحح مشروعك آليًا.</p>${ex ? `<p>أفضل نتيجة: ${ex.score} / ${ex.total} ${ex.passed ? '✓' : ''}</p>` : ''}${done === C.lessons.length ? `<a class="cta" href="#/exam/${fid}/backend">ابدأ الامتحان النهائي ←</a>` : `<p class="muted">لسه ${C.lessons.length - done} خطوة قبل فتح الامتحان.</p>`}</section>
  <section class="study-card"><h2>اللي بعده</h2><p>بعد ما تنشر الـAPI وتختبره، اتعلم الاختبار الآلي المتقدم، والطوابير، والتخزين المؤقت، والمراقبة. النجاح في الأسئلة مش شهادة إتقان، الخدمة اللي بتشتغل وتتحمل الحمل هي الدليل.</p></section>${sources()}`);
 };

 window.nxBackendLesson = function (fid, n) {
  const l = C.lessons[n - 1];
  ctx = `المتعلم في كورس الباك إند، الدرس ${n}: ${l.title}. هدفه: ${l.goal}. الشرح: ${l.sections.map(s => s.join(': ')).join('\n')}`;
  app.innerHTML = shell(fid, `${back(fid)}<header class="study-intro"><span class="k">الدرس ${n} من ${C.lessons.length}</span><h1>${esc(l.title)}</h1><p class="study-goal">بعد الدرس: ${esc(l.goal)}</p><p class="study-success"><b>الناتج اللي هتبنيه:</b> ${esc(l.outcome || l.goal)}</p><p class="muted">اقرأ، جرّب، غيّر، وبعدها اختبر فهمك. مش لازم تخلص الدرس في قعدة واحدة.</p></header>
   <nav class="study-jumps" aria-label="أقسام الدرس"><a href="#explain">الشرح</a><a href="#example">المثال</a><a href="#practice">التمارين</a><a href="#ready">قبل ما تكمل</a></nav>
   <article id="explain">${l.sections.map(([h, p]) => `<section class="study-section"><h2>${esc(h)}</h2>${prose(p)}</section>`).join("")}</article>
   <section id="example" class="study-card"><h2>مثال تقرأه وتغيّر فيه</h2><p>الأمثلة هنا محاكاة في المتصفح: نفس المنطق بدون شبكة أو قاعدة بيانات. اقرأه، غيّره، وبعدين شغّل النسخة الحقيقية على جهازك بالخطوات اللي في الدرس.</p>${code(l.code)}<div class="study-actions"><button class="btn" id="studyCopy">نسخ المثال</button><button class="btn btn-solid" id="studyEdit">افتح المثال في المحرر</button></div><h3>معاينة سريعة</h3><p class="muted">المعاينة معزولة وبتعرض نفس المثال. صور جهازك وروابط ملفاته مش موجودة هنا، فاختبر الملف الحقيقي عندك.</p>${resultPanel('js', l.code)}</section>
   <section id="practice"><h2>ابنِ حاجة بنفسك</h2><p>حاول الأول، وافتح التلميح لو وقفت. الحل مرجع بعد المحاولة، مش زر تعدي بيه التمرين.</p>${l.tasks.map((t, i) => `<article class="study-card"><span class="k">تمرين ${i + 1} من ${l.tasks.length}</span><h3>${esc(t.prompt)}</h3><details><summary>محتاج تلميح؟</summary><p>${esc(t.hint)}</p></details><details><summary>قارِن بحل مرجعي بعد المحاولة</summary>${code(t.solution)}</details><p class="study-success"><b>تتأكد إزاي؟</b> ${esc(t.criteria)}</p></article>`).join("")}</section>
   <section id="ready" class="study-card"><h2>قبل ما تكمل</h2>${l.checks.map(s => `<label class="study-check"><input type="checkbox"> <span>${esc(s)}</span></label>`).join("")}<p class="muted">دي قائمة مراجعة لنفسك، مش تصحيح آلي. سؤالَا التثبيت في الخطوة الجاية بيحفظوا إكمال الدرس على حسابك.</p></section>
   <div class="nav2"><span>${n > 1 ? `<a class="btn" href="#/l/${fid}/backend/${n - 1}">→ السابق</a>` : ""}</span><button class="askbtn" id="studyAsk">مش فاهم؟ اسأل المساعد</button><a class="btn btn-solid" href="#/q/${fid}/backend/${n}">ثبّت فهمك ←</a></div>`);
  document.getElementById('studyCopy').onclick = async e => { try { await navigator.clipboard.writeText(l.code); e.target.textContent = 'اتنسخ ✓'; } catch { e.target.textContent = 'حدد الكود وانسخه'; } };
  document.getElementById('studyEdit').onclick = openInEditor(l);
  document.getElementById('studyAsk').onclick = () => openPanel(`اشرح لي درس «${l.title}» ببساطة، وابدأ بسؤالي عن الجزء اللي مش فاهمه.`);
  document.querySelectorAll('.study-jumps a').forEach(a => a.onclick = e => { e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); });
 };

 window.nxBackendQuiz = function (fid, n) {
  const l = C.lessons[n - 1]; let i = 0;
  const step = () => {
   app.innerHTML = shell(fid, `${back(fid)}<span class="k">تثبيت الدرس ${n} · سؤال ${i + 1} من ${l.questions.length}</span><h1>${esc(l.title)}</h1><p>الغلط هنا فرصة للفهم. اقرأ السبب قبل ما تكمل.</p><div class="quiz" id="qbox"></div><div class="study-actions"><a class="btn" href="#/l/${fid}/backend/${n}">ارجع للشرح</a><button class="btn btn-solid" id="nx" hidden>كمّل ←</button></div>`);
   mcq(document.getElementById('qbox'), l.questions[i], (ok, fb) => {
    fb.textContent = (ok ? 'صح. ' : 'جرّب تاني. ') + l.questions[i][3];
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    if (!ok) return;
    const b = document.getElementById('nx'); b.hidden = false;
    b.onclick = () => {
     i++;
     if (i < l.questions.length) return step();
     P.lessons[lk('backend', n - 1)] = true; P.quizzes[lk('backend', n - 1)] = true; save();
     location.hash = n === C.lessons.length ? `#/l/${fid}/backend` : `#/l/${fid}/backend/${n + 1}`;
    };
   });
  };
  step();
 };

 window.nxBackendExam = function (fid) {
  let items = shuffle(C.exam), i = 0, right = 0, wrong = [];
  const result = () => {
   let passed = right / items.length >= C.passRate;
   const old = P.exams[vk('js')];
   if (!old || right > old.score) P.exams[vk('js')] = { score: right, total: items.length, passed, at: Date.now() };
   save();
   app.innerHTML = shell(fid, `${back(fid)}<header class="study-intro"><span class="badge">نتيجة كورس الباك إند</span><h1>${passed ? 'نجحت في اختبار الفهم' : 'محتاج مراجعة بسيطة وتطبيق أكتر'}</h1><p class="study-goal">${right} من ${items.length} · المطلوب ${number(Math.ceil(items.length * C.passRate))} إجابة صحيحة</p><p>النتيجة دي لاختبار فهم الباك إند. الإتقان العملي محتاج مشروعك كامل واختباره ونشره.</p></header>${wrong.length ? `<section class="study-card"><h2>راجع القرارات دي</h2>${wrong.map(q => `<h3>${esc(q[0])}</h3><p>${esc(q[3])}</p>`).join("")}</section>` : ''}<div class="study-actions"><a class="btn btn-solid" href="#/l/${fid}/backend/${C.projectLesson || C.lessons.length}">راجع مشروعك</a><button class="btn" id="retryPart">جرّب الامتحان تاني</button><a class="btn" href="#/l/${fid}/backend">خطة الكورس</a></div><p>كرر المشروع بفكرة جديدة لحد ما تقدر تكتبه وتشرح قراراتك بنفسك. بعد كده انشر الـAPI واختبره على رابط حقيقي.</p>`);
   document.getElementById('retryPart').onclick = () => nxBackendExam(fid);
  };
  const step = () => {
   if (i === items.length) return result();
   app.innerHTML = shell(fid, `${back(fid)}<span class="k">امتحان كورس الباك إند · النجاح ٨٠٪</span><h1>سؤال ${i + 1} من ${items.length}</h1><p>أول إجابة هي اللي بتتحسب. النتيجة تتسجل عند نهاية الامتحان.</p><div class="quiz" id="qbox"></div><button class="btn btn-solid" id="nx" hidden>السؤال التالي ←</button>`);
   let answered = false;
   mcq(document.getElementById('qbox'), items[i], (ok, fb) => {
    if (answered) return; answered = true;
    document.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.k === items[i][2]) b.classList.add('ok'); });
    if (ok) right++; else wrong.push(items[i]);
    fb.textContent = (ok ? 'صح. ' : 'الإجابة الصحيحة بالأخضر. ') + items[i][3];
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    const b = document.getElementById('nx'); b.hidden = false;
    b.textContent = i === items.length - 1 ? 'شوف النتيجة ←' : 'السؤال التالي ←';
    b.onclick = () => { i++; step(); };
   });
  };
  step();
 };
})();
