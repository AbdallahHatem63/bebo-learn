/* One open surface at a time: editor, assistant, navigation, or sign-in gate. */
(function(){
 const editor=document.querySelector('.nx-editor'),bot=document.getElementById('panel'),menu=document.getElementById('nxMenu'),fab=document.getElementById('fab'),edFab=document.getElementById('nxEditorFab');
 const scrim=document.createElement('div');scrim.className='nx-tool-scrim';scrim.hidden=true;document.body.appendChild(scrim);
 let surface=null,returnFocus=null;
 const original={editorOpen:NXEditor.open,editorClose:NXEditor.close,botOpen:openPanel,menuOpen:nxMenuOpen,menuClose:nxMenuClose};
 function sync(){document.body.classList.toggle('nx-surface-open',!!surface);scrim.hidden=!['editor','bot'].includes(surface);if(fab)fab.setAttribute('aria-expanded',String(surface==='bot'));if(edFab)edFab.setAttribute('aria-expanded',String(surface==='editor'));if(surface==='bot'){if(bot)bot.setAttribute('aria-hidden','false');bot.inert=false;}else{bot.setAttribute('aria-hidden','true');bot.inert=true;}}
 function close(restore=true){const old=surface;surface=null;if(old==='editor')original.editorClose();if(old==='bot')bot.classList.remove('open');if(old==='menu')original.menuClose();if(old==='gate')closeGate();sync();if(restore&&returnFocus?.isConnected&&!returnFocus.hidden)returnFocus.focus();}
 function begin(name){let from=document.activeElement;close(false);surface=name;returnFocus=from;sync();}
 NXEditor.open=(...args)=>{begin('editor');original.editorOpen(...args);if(editor.hidden){surface=null;sync();}};
 NXEditor.close=()=>{if(surface==='editor')close();else original.editorClose();};
 openPanel=q=>{begin('bot');original.botOpen(q);};
 window.nxMenuOpen=()=>{begin('menu');original.menuOpen();};
 window.nxMenuClose=()=>{if(surface==='menu')close();else original.menuClose();};
 const menuClose=document.createElement('button');menuClose.type='button';menuClose.className='btn nx-menu-close';menuClose.textContent='إغلاق القائمة ×';menuClose.setAttribute('aria-label','إغلاق القائمة');menu.prepend(menuClose);
 if(bot){bot.setAttribute('role','dialog');bot.setAttribute('aria-modal','true');bot.setAttribute('aria-label','المساعد الذكي');}if(fab)fab.setAttribute('aria-controls','panel');if(edFab)edFab.setAttribute('aria-controls','nxEditorDialog');if(editor)editor.id='nxEditorDialog';
 document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#nxEditorFab')){e.preventDefault();e.stopImmediatePropagation();NXEditor.open();return;}
  if(t.closest('#nxEdClose')){e.preventDefault();e.stopImmediatePropagation();NXEditor.close();return;}
  if(t.closest('#fab')){e.preventDefault();e.stopImmediatePropagation();surface==='bot'?close():openPanel();return;}
  if(t.closest('#pclose')){e.preventDefault();e.stopImmediatePropagation();close();return;}
  if(t.closest('#nxBurger')){e.preventDefault();e.stopImmediatePropagation();surface==='menu'?close():nxMenuOpen();return;}
  if(t.closest('.nx-menu-close')||t.id==='nxbScrim'||t===scrim){e.preventDefault();e.stopImmediatePropagation();close();return;}
  if(t.closest('.nxb-mi')){close(false);}
 },true);
 document.addEventListener('keydown',e=>{if(!surface)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return;}if(e.key==='Tab'&&['editor','bot','menu'].includes(surface)){const root=surface==='editor'?editor:surface==='bot'?bot:menu;const items=[...root.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}},true);
 window.addEventListener('hashchange',()=>close(false));
 window.NXSurfaces={close,active:()=>surface};sync();
})();
