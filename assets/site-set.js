/* إعدادات الخدمات اللي يغيّرها صاحب الموقع من «إدارة سين» ← تبويب «الموقع»:
   العلامات والترتيب والإخفاء. تنحفظ في جدول site_settings، وتنطبق على الرئيسية وصفحة الطلب على طول.
   لو ما فيه شي محفوظ أو انقطع الاتصال، يبقى ترتيب catalog.js */
(function(){
  var S=window.SEEN, K='seen-site-set';
  S.TAGS={hot:['الأكثر طلبًا','Most requested'],best:['الأكثر مبيعًا','Best seller'],pick:['نرشّحها لك','Our pick'],fresh:['جديد','New']};
  var all=S.SERVICES.concat(S.PACKAGES), ids={}, tags0={};
  all.forEach(function(s){ids[s.id]=1; var t=s.hot?(s.items?'pick':'hot'):s.pick?'pick':''; if(t) tags0[s.id]=t;});
  S.SET0={tags:tags0,order:S.TOP.slice(),hide:[]};
  function clean(v){ v=v&&typeof v==='object'?v:{}; var o={tags:{},order:[],hide:[]}, t=v.tags||{};
    Object.keys(t).forEach(function(k){if(ids[k]&&S.TAGS[t[k]])o.tags[k]=t[k];});
    (Array.isArray(v.order)?v.order:[]).forEach(function(k){if(ids[k]&&o.order.indexOf(k)<0)o.order.push(k);});
    (Array.isArray(v.hide)?v.hide:[]).forEach(function(k){if(ids[k]&&o.hide.indexOf(k)<0)o.hide.push(k);});
    return o; }
  S.cleanSet=clean;
  S.applySet=function(v){ var o=v?clean(v):S.SET0; S.SET=o;
    all.forEach(function(s){s.tag=o.tags[s.id]||''; s.hidden=o.hide.indexOf(s.id)>=0;}); S.TOP=o.order; };
  S.rank=function(s){var i=S.TOP.indexOf(s.id); return i<0?999:i;};
  S.tagOf=function(s,en){var t=S.TAGS[s.tag]; return t?t[en?1:0]:'';};
  function read(){try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}}
  S.cacheSet=function(v){try{v?localStorage.setItem(K,JSON.stringify(v)):localStorage.removeItem(K)}catch(e){}};
  S.applySet(read());
  S.fetchSet=async function(){ var c=window.SEEN_CONFIG;
    var r=await fetch(c.SUPABASE_URL+'/rest/v1/site_settings?key=eq.services&select=value',{cache:'no-store',headers:{apikey:c.SUPABASE_ANON_KEY,Authorization:'Bearer '+c.SUPABASE_ANON_KEY}});
    if(!r.ok) throw new Error('HTTP '+r.status); var d=await r.json(); return d.length?clean(d[0].value):null; };
  S.syncSet=async function(){ var v=S.dbReady()?await S.fetchSet():read(), a=JSON.stringify(S.SET); S.cacheSet(v); S.applySet(v); if(JSON.stringify(S.SET)!==a) dispatchEvent(new Event('seen:set')); };
  if(!document.documentElement.hasAttribute('data-admin')){
    S.syncSet().catch(function(){});
    document.addEventListener('visibilitychange',function(){if(!document.hidden)S.syncSet().catch(function(){});});
    addEventListener('pageshow',function(e){if(e.persisted)S.syncSet().catch(function(){});});
    addEventListener('storage',function(e){if(e.key===K)S.syncSet().catch(function(){});});
  }
})();
