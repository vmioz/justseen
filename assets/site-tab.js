/* تبويب «الموقع» في إدارة سين. io: {load(), save(v), counts:{اسم الخدمة: عدد}, toast(m)} */
window.SEEN_SITE_TAB=function(box,io){
  var S=window.SEEN, set=null, kind='svc', q='', undo=[], saving=0, timer=null;
  var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var src=function(){return kind==='pkg'?S.PACKAGES:S.SERVICES};
  var copy=function(v){return JSON.parse(JSON.stringify(v))};
  var sorted=function(){return src().slice().sort(function(a,b){return S.rank(a)-S.rank(b)})};
  box.innerHTML='<div class="st"><div class="st-h"><div><b>خدمات الموقع</b><small>ينحفظ لحاله ويطلع للزوار على طول.</small></div><span class="st-s" id="stS" role="status"></span></div>'
   +'<div class="st-t"><div class="st-k" role="group" aria-label="النوع"><button type="button" data-k="svc" class="on">الخدمات</button><button type="button" data-k="pkg">الباقات</button></div><input class="inp" id="stQ" type="search" placeholder="ابحث عن خدمة" aria-label="ابحث عن خدمة"><button type="button" class="btn btn-ghost btn-sm" id="stU" disabled>تراجع</button></div>'
   +'<div id="stList"><p class="empty">جاري التحميل…</p></div><button type="button" class="linkbtn" id="stR">رجّع الترتيب والعلامات الأصلية</button></div>';
  var $=function(s){return box.querySelector(s)};
  var state=function(m,c){var e=$('#stS'); e.textContent=m; e.className='st-s '+(c||'')};
  var cnt=function(n){return !n?'ما لها طلبات مسجلة':n===1?'طلب واحد':n===2?'طلبين':n+(n<11?' طلبات':' طلب')};
  function row(s,i,list){
    var n=io.counts[s.name]||0, tags=Object.keys(S.TAGS).filter(function(k){return kind==='svc'||k!=='hot'});
    var warn=(s.tag==='hot'||s.tag==='best')&&!n;
    return '<li class="'+(s.hidden?'off':'')+'" data-id="'+s.id+'"><span class="no">'+(q?'·':i+1)+'</span><div class="nm"><b>'+esc(s.name)+'</b><small>'+(s.quote?'حسب النطاق':'من '+s.price+' ر.س')+(warn?'':' · '+cnt(n))+'</small>'+(warn?'<em>ما لها طلبات مسجلة هنا، تأكد إن العلامة صحيحة</em>':'')+'</div>'
     +'<select data-tag aria-label="علامة '+esc(s.name)+'"><option value="">بدون علامة</option>'+tags.map(function(k){return '<option value="'+k+'"'+(s.tag===k?' selected':'')+'>'+S.TAGS[k][0]+'</option>'}).join('')+'</select>'
     +'<div class="mv"><button type="button" data-mv="top" aria-label="أول القائمة"'+(i?'':' disabled')+'>⤒</button><button type="button" data-mv="-1" aria-label="فوق"'+(i?'':' disabled')+'>↑</button><button type="button" data-mv="1" aria-label="تحت"'+(i<list.length-1?'':' disabled')+'>↓</button></div>'
     +'<label class="sw"><input type="checkbox" data-hide '+(s.hidden?'':'checked')+' aria-label="ظاهرة في الموقع"><i></i></label></li>';
  }
  function view(){return sorted().filter(function(s){return !q||(s.name+' '+(s.kw||'')).toLowerCase().indexOf(q)>=0})}
  function paint(){
    var l=view(), shown=0, line=false;
    $('#stList').innerHTML=l.length?'<ul>'+l.map(function(s,i){var h=row(s,i,l); if(kind==='svc'&&!q&&!line){if(!s.hidden)shown++; if(shown===4){line=true; h+='<li class="cut">اللي فوق هذا الخط تطلع أول في الجوال</li>'}} return h}).join('')+'</ul>':'<p class="empty">ما لقينا خدمة بهالاسم</p>';
    $('#stU').disabled=!undo.length;
  }
  function change(fn,msg){ undo.push(copy(set)); if(undo.length>30)undo.shift(); fn(); commit(msg); }
  function commit(){ S.applySet(set); set=copy(S.SET); paint(); state('يحفظ…'); clearTimeout(timer); timer=setTimeout(push,450); }
  async function push(){ var my=++saving, v=copy(set); try{ await io.save(v); if(my===saving) state('انحفظ ✓ والموقع تحدّث','ok'); }catch(e){ if(my===saving){ state('ما انحفظ: '+(e&&e.message||'تأكد من النت'),'err'); } } }
  function fullOrder(){ /* نثبت الترتيب الظاهر كامل عشان السهم ينقل خطوة وحدة بالضبط */
    var a=S.SERVICES.slice().sort(function(x,y){return S.rank(x)-S.rank(y)}), b=S.PACKAGES.slice().sort(function(x,y){return S.rank(x)-S.rank(y)});
    return a.concat(b).map(function(s){return s.id}); }
  function move(id,how){ var o=fullOrder(), vis=view().map(function(s){return s.id}), at=vis.indexOf(id), to=how==='top'?0:at+(+how); if(to<0||to>=vis.length) return; var ref=how==='top'?sorted()[0].id:vis[to];
    o.splice(o.indexOf(id),1); o.splice(o.indexOf(ref)+(how==='1'?1:0),0,id); change(function(){set.order=o}); }
  box.onclick=function(e){ var b=e.target.closest('button'); if(!b) return;
    if(b.dataset.k){ kind=b.dataset.k; q=''; $('#stQ').value=''; box.querySelectorAll('[data-k]').forEach(function(x){x.classList.toggle('on',x===b)}); return paint(); }
    if(b.dataset.mv){ var id=b.closest('li').dataset.id, mv=b.dataset.mv; move(id,mv); var n=box.querySelector('li[data-id="'+id+'"]'); if(n){ n.classList.add('hit'); setTimeout(function(){n.classList.remove('hit')},900); n.scrollIntoView({block:'nearest',behavior:'smooth'}); var f=n.querySelector('[data-mv="'+mv+'"]'); if(f&&!f.disabled)f.focus({preventScroll:true}); } return; }
    if(b.id==='stU'&&undo.length){ set=undo.pop(); return commit(); }
    if(b.id==='stR') change(function(){set=copy(S.SET0)}); };
  box.onchange=function(e){ var li=e.target.closest('li'); if(!li) return; var id=li.dataset.id;
    if(e.target.hasAttribute('data-tag')) change(function(){ if(e.target.value) set.tags[id]=e.target.value; else delete set.tags[id]; });
    else if(e.target.hasAttribute('data-hide')) change(function(){ set.hide=set.hide.filter(function(x){return x!==id}); if(!e.target.checked) set.hide.push(id); }); };
  box.oninput=function(e){ if(e.target.id==='stQ'){ q=e.target.value.trim().toLowerCase(); paint(); } };
  io.load().then(function(v){ S.applySet(v); set=copy(S.SET); paint(); state('') },function(e){ $('#stList').innerHTML='<div class="alert">ما قدرنا نفتح الإعدادات: '+esc(e&&e.message||'')+'</div>'; });
};
