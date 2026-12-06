/* The full HTML course loads only when an authenticated learner opens HTML. */
(function(){
 let ready=null;
 function script(url){return new Promise((resolve,reject)=>{let s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('course load failed'));};document.head.appendChild(s);});}
 window.NXLoadHTML=()=>{if(!ready)ready=script('html-course.js?v=5').then(()=>script('lesson-locales.js?v=5')).then(()=>script('dialect-text.js?v=5')).then(()=>script('course-ui.js?v=5')).catch(e=>{ready=null;throw e;});return ready;};

 let cssReady=null;
 window.NXLoadCSS=()=>{if(!cssReady)cssReady=script('css-course.js?v=1').then(()=>script('css-course-ui.js?v=1')).catch(e=>{cssReady=null;throw e;});return cssReady;};
 let jsReady=null;
 window.NXLoadJS=()=>{if(!jsReady)jsReady=script('js-course.js?v=1').then(()=>script('js-course-ui.js?v=1')).catch(e=>{jsReady=null;throw e;});return jsReady;};
 let reactReady=null;
 window.NXLoadReact=()=>{if(!reactReady)reactReady=script('react-course.js?v=1').then(()=>script('react-course-ui.js?v=1')).catch(e=>{reactReady=null;throw e;});return reactReady;};
 let backendReady=null;
 window.NXLoadBackend=()=>{if(!backendReady)backendReady=script('backend-course.js?v=1').then(()=>script('backend-course-ui.js?v=1')).catch(e=>{backendReady=null;throw e;});return backendReady;};
 let pythonReady=null;
 window.NXLoadPython=()=>{if(!pythonReady)pythonReady=script('python-course.js?v=1').then(()=>script('python-course-ui.js?v=1')).catch(e=>{pythonReady=null;throw e;});return pythonReady;};
})();
