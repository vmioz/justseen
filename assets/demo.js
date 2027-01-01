/* تصفّح موقع من شغلنا وانت داخل سين: نافذة فوق الصفحة بدون رابط خارجي. أي زر عليه data-demo="cake" يفتحها */
(function(){
  var D={cake:{t:'موقع متجر كيك',s:[['design','صمّم الكيكة'],['swipe','تصفّح الكيكات'],['story','الكيكة تنفتح']],wa:'مرحبًا سين، جربت موقع الكيك عندكم وأبي موقع لمشروعي. نشاطي: '}};
  var box,fr,cur,last,cache={},en=function(){return document.documentElement.lang==='en'};
  var css='#sd{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:#0b1512;color:#F7F3EC;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}#sd.on{display:flex}#sd header{display:flex;align-items:center;gap:10px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top,0px));position:static;background:none;border:0}#sd header b{font:700 16px Alexandria,sans-serif;flex:1;color:#F7F3EC}#sd header small{display:block;font:400 12.5px "IBM Plex Sans Arabic",sans-serif;color:#AEBBB4}#sd .x{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:20px;cursor:pointer;flex:none}#sd .w{background:#E2C27E;color:#0F1A15;border-radius:999px;padding:11px 17px;font-weight:700;font-size:14.5px;text-decoration:none;white-space:nowrap}#sd nav{display:flex;gap:6px;padding:0 14px 10px;justify-content:center}#sd nav button{flex:1;max-width:190px;min-height:42px;border:0;border-radius:999px;background:rgba(255,255,255,.09);color:#DCE4DF;font:600 14px "IBM Plex Sans Arabic",sans-serif;cursor:pointer}#sd nav [aria-pressed=true]{background:#F7F3EC;color:#0F1A15}#sd .f{flex:1;min-height:0;position:relative;display:flex;justify-content:center}#sd iframe{border:0;width:100%;height:100%;background:#0b1512;border-radius:22px 22px 0 0;opacity:0;transition:opacity .35s}#sd iframe.ok{opacity:1}#sd .l{position:absolute;inset:0;display:grid;place-items:center;color:#AEBBB4;font-size:15px}@media(min-width:760px){#sd .f{padding:6px 0 20px}#sd iframe{max-width:412px;max-height:880px;margin:auto 0;border-radius:42px;box-shadow:0 0 0 10px #000,0 0 0 12px #3c4a44}}';
  function make(){
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    box=document.createElement('div'); box.id='sd'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true');
    box.innerHTML='<header><button class="x" type="button" aria-label="إغلاق">✕</button><b></b><a class="w" target="_blank" rel="noopener"></a></header><nav></nav><div class="f"><div class="l"></div></div>';
    document.body.appendChild(box); fr=box.querySelector('.f');
    box.querySelector('.x').onclick=function(){ if(history.state&&history.state.sd) history.back(); else close(); };
    addEventListener('popstate',function(){ if(box.classList.contains('on')) close(); });
    addEventListener('keydown',function(e){ if(e.key==='Escape'&&box.classList.contains('on')) box.querySelector('.x').click(); });
  }
  function load(k,i){
    cur=i; var d=D[k], n=k+'-'+d.s[i][0];
    [].forEach.call(box.querySelectorAll('nav button'),function(b,j){b.setAttribute('aria-pressed',j===i)});
    var o=fr.querySelector('iframe'); if(o) o.remove(); var l=fr.querySelector('.l'); l.textContent=en()?'Opening the site…':'نفتح لك الموقع…';
    (cache[n]=cache[n]||fetch('works/demo/'+n+'.html').then(function(r){ if(!r.ok) throw 0; return r.text(); })).then(function(h){
      if(cur!==i||!box.classList.contains('on')) return; var f=document.createElement('iframe'); f.title=d.s[i][1]; f.setAttribute('sandbox','allow-scripts allow-forms');
      f.onload=function(){ f.classList.add('ok'); l.textContent=''; }; f.srcdoc=h; fr.appendChild(f);
    }).catch(function(){ delete cache[n]; if(cur!==i) return; l.textContent=en()?'Could not open it. Try again.':'ما انفتح، تأكد من الإنترنت وجرب مرة ثانية.'; });
  }
  function open(k){
    var d=D[k]; if(!d) return; if(!box) make(); last=document.activeElement;
    box.querySelector('b').innerHTML=(en()?'Cake shop website':d.t)+'<small>'+(en()?'A demo. Orders here are not real':'جرّبه كأنك زبون، والطلب فيه تجريبي')+'</small>';
    var w=box.querySelector('.w'); w.textContent=en()?'I want one':'أبي موقع مثله'; w.href='https://wa.me/966594827253?text='+encodeURIComponent(d.wa);
    box.querySelector('nav').innerHTML=''; d.s.forEach(function(s,i){var b=document.createElement('button'); b.type='button'; b.textContent=en()?['Design a cake','Browse cakes','See it open'][i]:s[1]; b.onclick=function(){load(k,i)}; box.querySelector('nav').appendChild(b)});
    box.classList.add('on'); document.documentElement.style.overflow='hidden'; try{history.pushState({sd:1},'')}catch(_){}
    load(k,0); box.querySelector('.x').focus({preventScroll:true}); try{window.gtag&&gtag('event','demo_open',{demo:k})}catch(_){}
  }
  function close(){ box.classList.remove('on'); document.documentElement.style.overflow=''; var f=fr.querySelector('iframe'); if(f) f.remove(); cur=-1; if(last&&last.focus) last.focus({preventScroll:true}); }
  document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-demo]'); if(!b||!b.getAttribute('data-demo')) return; e.preventDefault(); open(b.getAttribute('data-demo')); });
})();
