
/* Runtime dialect pass for interface text that is not in the lesson pack (course-ui.js templates, headings).
   It only touches Arabic words inside [data-nx-content], never code, pre, textarea or the editor. */
(function(){
 'use strict';
 const MAPS={"gulf": {"ده": "هذا", "دي": "هذي", "دول": "هذول", "إيه": "وش", "ايه": "وش", "ليه": "ليش", "إزاي": "كيف", "ازاي": "كيف", "دلوقتي": "الحين", "كده": "كذا", "لسه": "للحين", "جوه": "داخل", "زي": "مثل", "كتير": "كثير", "تاني": "ثاني", "التاني": "الثاني", "أيوه": "إي", "لحد": "لين", "إحنا": "احنا", "عايز": "تبي", "عايزين": "نبي", "اعمل": "سوّ", "خلي": "خلّ", "خلّي": "خلّ", "خليك": "خلّك", "خد": "خذ", "ادي": "هذا", "فين": "وين", "مين": "من", "حاجة": "شي", "حاجات": "أشياء", "ورا": "وراء", "بتاعته": "حقه", "بيدي": "يعطي", "بياخد": "ياخذ", "بيتقري": "ينقرأ", "بيتنسي": "ينسى", "اتقرأ": "انقرأ", "اتظبط": "انضبط", "اتعمل": "انعمل", "هتبقى": "راح تكون", "بيبقى": "يكون", "مش": "مو", "فيهوش": "فيه", "شوية": "شوي", "اتنسخ": "اننسخ", "خُد": "خذ"}, "sham": {"ده": "هاد", "دي": "هاي", "دول": "هدول", "إيه": "شو", "ايه": "شو", "ليه": "ليش", "إزاي": "كيف", "ازاي": "كيف", "دلوقتي": "هلأ", "كده": "هيك", "لسه": "لسا", "جوه": "جوّا", "زي": "مثل", "كتير": "كتير", "تاني": "تاني", "أيوه": "إي", "لحد": "لحد", "إحنا": "نحنا", "عايز": "بدك", "عايزين": "بدنا", "اعمل": "اعمل", "خلي": "خلّي", "فين": "وين", "مين": "مين", "حاجة": "شي", "حاجات": "أشيا", "ورا": "ورا", "بتاعته": "تبعه", "مش": "مو", "شوية": "شوي", "فيه": "في", "فيها": "فيها", "لازم": "لازم", "ممكن": "ممكن", "عشان": "لأنو", "كمان": "كمان", "بس": "بس", "اللي": "يلي", "أهو": "هو", "دايمًا": "دايماً", "اتنسخ": "اتنسخ", "خُد": "خُد"}, "magh": {"ده": "هذا", "دي": "هادي", "دول": "هادو", "إيه": "شنو", "ايه": "شنو", "ليه": "علاش", "إزاي": "كيفاش", "ازاي": "كيفاش", "دلوقتي": "دابا", "كده": "هكا", "لسه": "باقي", "جوه": "داخل", "زي": "بحال", "كتير": "بزاف", "تاني": "اخر", "أيوه": "إيه", "لحد": "حتى", "إحنا": "احنا", "عايز": "بغيتي", "عايزين": "بغينا", "اعمل": "دير", "خلي": "خلي", "فين": "فين", "مين": "شكون", "حاجة": "شي", "حاجات": "حوايج", "ورا": "ورا", "بتاعته": "ديالو", "مش": "ماشي", "شوية": "شوية", "مفيش": "ما كاينش", "اللي": "لي", "عشان": "باش", "لازم": "خاصك", "ممكن": "يمكن", "بس": "غير", "كمان": "اكثر", "اتنسخ": "اتنسخ", "خُد": "خُد"}};
 const NEG={"gulf": {"مفيش": "ما فيه", "مفيهوش": "ما فيه", "معندكش": "ما عندك", "مينفعش": "ما ينفع", "مايتفاجئش": "لا يتفاجأ", "متقدرش": "ما تقدر", "متبنيهوش": "لا تبنيه", "متبقاش": "لا تكون", "متخليش": "لا تخلي", "مظهرش": "ما يظهر"}, "sham": {"مفيش": "ما في", "مفيهوش": "ما فيه", "معندكش": "ما عندك", "مينفعش": "ما ينفع", "مايتفاجئش": "لا يتفاجأ", "متقدرش": "ما تقدر", "متبنيهوش": "لا تبنيه", "متبقاش": "لا تكون", "متخليش": "لا تخلي", "مظهرش": "ما يظهر"}, "magh": {"مفيش": "ما كاينش", "مفيهوش": "ما فيه", "معندكش": "ما عندك", "مينفعش": "ما ينفع", "مايتفاجئش": "لا يتفاجأ", "متقدرش": "ما تقدر", "متبنيهوش": "لا تبنيه", "متبقاش": "لا تكون", "متخليش": "لا تخلي", "مظهرش": "ما يظهر"}};
 const NONV=/^[وف]?(بيانات|بنية|بنفس\S*|بنسب\S*|بأ\S*|بنود\S*|بتاريخ|بتبويب|بتروح|بيت(?:ك|ه|ها|نا)?|بين(?:ما|ك|ه|ها)?|بنوع\S*|بتفصيل|بتنسيق|بترتيب|بتعديل)$/;
 const AR=/[\u0621-\u064a]+/g;
 function word(w,name){
  const M=MAPS[name];
  if(M[w])return M[w];
  for(const p of ['و','ف']){if(w[0]===p&&M[w.slice(1)])return p+M[w.slice(1)];}
  for(const p of ['','و','ف']){
   if(p&&w[0]!==p)continue;const b=w.slice(p.length);
   if(NEG[name][b])return p+NEG[name][b];
   if(b.length>=5&&b[0]==='م'&&b.slice(-1)==='ش'&&'تيا'.includes(b[1])&&b!=='مظهرش'){let s=b.slice(1,-1);if(s[0]==='ا')s=s.slice(1);if(s&&'تيأن'.includes(s[0]))return p+(name==='magh'?'ما ':'لا ')+s+(name==='magh'?'ش':'');}
  }
  let m=w.match(/^([وف]?)ه([يتنأ])([\u0621-\u064a]{2,})$/);
  if(m&&!/^[وف]?هيكل/.test(w)&&!/^[وف]?هنا/.test(w)){return m[1]+({gulf:'راح ',sham:'رح ',magh:'غادي '})[name]+m[2]+m[3];}
  m=w.match(/^([وف]?)ب([يتنأ])([\u0621-\u064a]{2,})$/);
  if(m&&!NONV.test(w)){if(name==='gulf')return m[1]+m[2]+m[3];if(name==='magh')return m[1]+'ك'+m[2]+m[3];}
  return w;
 }
 const GROUP={'ar-gulf':'gulf','ar-sham':'sham','ar-maghreb':'magh'};
 function convert(text,name){return text.replace(AR,w=>word(w,name));}
 const SKIP='PRE,CODE,TEXTAREA,SCRIPT,STYLE,.nx-editor,#panel,#fab';
 function run(root){
  const name=GROUP[window.NXLessonLocale&&window.NXLessonLocale.active()];if(!name)return;
  const host=root.nodeType===1?root:root.parentElement;if(!host||!host.closest)return;
  const scope=host.closest('[data-nx-content]')||host.querySelector&&host.querySelector('[data-nx-content]');
  if(!scope)return;
  const w=document.createTreeWalker(scope.nodeType===1?scope:document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){
   if(n.parentElement&&n.parentElement.closest(SKIP))continue;
   const v=convert(n.data,name);if(v!==n.data)n.data=v;
  }
 }
 let t=0;
 function schedule(){clearTimeout(t);t=setTimeout(()=>{try{run(document.body);}catch(e){}},30);}
 function start(){new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});schedule();}
 if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
 window.NXDialectText={convert,run};
})();
