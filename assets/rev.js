/* رأي العملاء في صفحة الخدمة: أحدث تقييمين لنفس الخدمة. الكلام مثل ما كتبه العميل، والطويل ينقص من آخره بس */
(function(){
  var box=document.getElementById('svcRev'); if(!box) return;
  var N={homework:['حل واجبات'],'course-projects':['مشاريع مقررات'],research:['بحوث جامعية'],summaries:['تلخيص مناهج'],presentations:['عروض تقديمية','ملف مشروع كامل بوربينت'],'full-website':['موقع متكامل لمشروعك']};
  var h1=document.querySelector('h1'), names=(N[box.dataset.svc]||[]).concat(h1?[h1.textContent.trim()]:[]);
  var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  function show(all){
    var l=all.filter(function(r){return names.indexOf(String(r.service_name||'').trim())>-1&&r.rating>=4&&r.body}).slice(0,2); if(!l.length) return;
    box.innerHTML='<h2>وش قالوا عنها</h2><div class="srs">'+l.map(function(r){var b=String(r.body); if(b.length>170) b=b.slice(0,b.lastIndexOf(' ',165)).replace(/[.،,\s]+$/,'')+'…';
      return '<blockquote><span aria-label="'+r.rating+' من 5">'+'★'.repeat(r.rating)+'</span><p dir="auto">'+esc(b)+'</p><cite>'+esc(r.name)+'</cite></blockquote>'}).join('')+'</div><a class="srl" href="index.html#reviews">شوف كل الآراء</a>';
    box.hidden=false;
  }
  if(window.SEEN_REVIEWS) return show(window.SEEN_REVIEWS);
  var c=window.SEEN_CONFIG||{}; if(!c.SUPABASE_URL) return;
  fetch(c.SUPABASE_URL+'/rest/v1/reviews?select=name,service_name,rating,body,created_at&order=created_at.desc&limit=100',{headers:{apikey:c.SUPABASE_ANON_KEY,Authorization:'Bearer '+c.SUPABASE_ANON_KEY}}).then(function(r){return r.ok?r.json():[]}).then(show).catch(function(){});
})();
