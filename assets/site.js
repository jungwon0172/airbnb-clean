(function(){
  var root=document.documentElement;
  // 다크 모드 토글 (설정값만 localStorage에 저장)
  document.querySelectorAll('.theme-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var dark = root.dataset.theme ? root.dataset.theme==='dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      var next = dark ? 'light' : 'dark';
      root.dataset.theme = next;
      try{ localStorage.setItem('theme', next); }catch(e){}
    });
  });
  // sticky 목차 현재 섹션 강조
  var toc=document.querySelector('.toc');
  if(toc && 'IntersectionObserver' in window){
    var links={}; toc.querySelectorAll('a').forEach(function(a){ links[a.getAttribute('href').slice(1)]=a; });
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){
        Object.keys(links).forEach(function(k){ links[k].classList.remove('on'); });
        var a=links[e.target.id]; if(a){ a.classList.add('on'); a.scrollIntoView({block:'nearest',inline:'nearest'}); }
      }});
    },{rootMargin:'-20% 0px -70% 0px'});
    Object.keys(links).forEach(function(k){ var s=document.getElementById(k); if(s) io.observe(s); });
  }
  // 복사 버튼
  document.querySelectorAll('.copy-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.parentNode.querySelector('pre').innerText;
      var done=function(){ b.textContent='복사됨'; setTimeout(function(){ b.textContent='복사'; },1500); };
      if(navigator.clipboard){ navigator.clipboard.writeText(t).then(done,function(){}); }
      else { var ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
    });
  });
  // 인쇄 버튼
  document.querySelectorAll('.print-btn').forEach(function(b){ b.addEventListener('click',function(){ window.print(); }); });
  // 체크리스트 상태 저장 (이 기기 브라우저에만 저장)
  var cl=document.querySelectorAll('.check-list input');
  if(cl.length){
    var key='chk:'+location.pathname, saved=[];
    try{ saved=JSON.parse(localStorage.getItem(key)||'[]'); }catch(e){}
    cl.forEach(function(c,i){ c.checked=saved.indexOf(i)>-1; c.addEventListener('change',function(){
      var on=[]; cl.forEach(function(x,j){ if(x.checked) on.push(j); });
      try{ localStorage.setItem(key, JSON.stringify(on)); }catch(e){}
    }); });
    document.querySelectorAll('.reset-btn').forEach(function(b){ b.addEventListener('click',function(){
      cl.forEach(function(c){ c.checked=false; }); try{ localStorage.removeItem(key); }catch(e){}
    }); });
  }
  // 시세표 필터·정렬
  var tb=document.querySelector('#rate-body');
  if(tb){
    var rows=[].slice.call(tb.querySelectorAll('tr')), st={region:'all',size:'all',pay:'all'};
    var cnt=document.querySelector('#rate-count'), sortSel=document.querySelector('#rate-sort');
    function apply(){
      var vis=0;
      rows.forEach(function(r){
        var ok=['region','size','pay'].every(function(k){ return st[k]==='all' || r.dataset[k]===st[k]; });
        r.hidden=!ok; if(ok) vis++;
      });
      var how=sortSel.value;
      var sorted=rows.slice().sort(function(a,b){
        if(how==='base') return a.dataset.i-b.dataset.i;
        var x=parseFloat(a.dataset[how]), y=parseFloat(b.dataset[how]);
        return (isNaN(y)?-1:y)-(isNaN(x)?-1:x);
      });
      sorted.forEach(function(r){ tb.appendChild(r); });
      cnt.textContent=vis+'건 표시 / 전체 '+rows.length+'건';
    }
    document.querySelectorAll('.filters .chip').forEach(function(c){
      c.addEventListener('click',function(){
        var g=c.dataset.g; st[g]=c.dataset.v;
        document.querySelectorAll('.chip[data-g="'+g+'"]').forEach(function(x){ x.setAttribute('aria-pressed', x===c?'true':'false'); });
        apply();
      });
    });
    sortSel.addEventListener('change',apply); apply();
  }
})();
