/* Text-only course overlays. Code, answer indices and progress keys stay in the source course. */
(function(){
 'use strict';
 const C=window.NX_HTML_COURSE,base=JSON.parse(JSON.stringify(C));
 let manifest=null,active='ar-eg',pending=null,attempted='';
 const textPath=/^(title|description|lessons\.\d+\.(title|goal|outcome|sections\.\d+\.[01]|tasks\.\d+\.(prompt|hint|criteria)|checks\.\d+|questions\.\d+\.(0|1\.\d+|3))|exam\.\d+\.(0|1\.\d+|3))$/;
 function setPath(obj,path,value){const a=path.split('.');let x=obj;for(let i=0;i<a.length-1;i++)x=x[a[i]];x[a.at(-1)]=value;}
 function reset(){Object.keys(C).forEach(k=>delete C[k]);Object.assign(C,JSON.parse(JSON.stringify(base)));}
 function update(){LANGS.html.lessons=C.lessons.map(l=>[l.title,l.sections.map(s=>s.join('\n')).join('\n'),l.code,l.tasks[0].prompt]);QUIZ.html=C.lessons.map(l=>l.questions);}
 function country(){try{return localStorage.getItem('nx_country')||'EG';}catch{return 'EG';}}
 async function load(){
  const cc=country().toUpperCase(),group=window.NXCountry?.localeFor(cc)||'ar-eg';
  const ul=window.NXLang?.lessonLocale?.()||'';const wanted=ul||(cc==='EG'?'ar-eg':'ar-'+cc.toLowerCase());
  if(attempted===wanted)return;
  attempted=wanted;
  try{
   if(!manifest){let r=await fetch('course-locales/manifest.json?v='+C.version);if(!r.ok)throw Error('manifest unavailable');manifest=await r.json();}
   const locale=manifest.available.includes(wanted)?wanted:ul?'ar-eg':manifest.available.includes(group)?group:'ar-eg';
   reset();active='ar-eg';
   if(locale!=='ar-eg'){
    let r=await fetch('course-locales/lessons-'+locale+'.json?v='+C.version);if(!r.ok)throw Error('overlay unavailable');let pack=await r.json();
    if(pack.status!=='reviewed'||pack.sourceFingerprint!==manifest.sourceFingerprint||pack.locale!==locale||!pack.texts)throw Error('stale or unreviewed overlay');
    for(let [path,value] of Object.entries(pack.texts)){if(!textPath.test(path)||typeof value!=='string')throw Error('invalid text path');setPath(C,path,value);}
    active=locale;
   }
   update();
  }catch(e){reset();active='ar-eg';update();}
 }
 window.NXLessonLocale={
  refresh(){if(pending)return pending;pending=load().finally(()=>pending=null);return pending;},
  active:()=>active,
  note:()=>!(window.NXLang&&NXLang.current()!=='ar')&&active==='ar-eg'&&country()!=='EG'?'شرح الدروس ظاهر بالمصري مؤقتًا، لأن نسخة لهجة بلدك لسه مش جاهزة. الكود والمحتوى التعليمي واحد.':'',
  source:()=>base
 };
})();
