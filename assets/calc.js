(function(){
  var f=document.getElementById('calc'); if(!f) return;
  var $=function(id){ return document.getElementById(id); };
  var won=function(n){ return Math.round(n).toLocaleString('ko-KR')+'원'; };
  function mode(){
    var m=$('c-type').value;
    document.querySelectorAll('[data-for]').forEach(function(el){
      el.hidden = el.getAttribute('data-for').split(' ').indexOf(m)<0;
    });
  }
  function calc(){
    mode();
    var m=$('c-type').value, mw=parseFloat($('c-year').value);
    var amt=parseFloat($('c-amt').value)||0, out=$('c-out'), v=$('c-verdict'), more=$('c-more');
    var hr, need='', month='';
    if(m==='case'){
      var mins=(parseFloat($('c-clean').value)||0)+(parseFloat($('c-move').value)||0)+(parseFloat($('c-wash').value)||0);
      var cost=parseFloat($('c-cost').value)||0, per=parseFloat($('c-per').value)||0;
      if(!mins){ out.textContent='-'; v.textContent='소요 시간을 입력하세요.'; more.textContent=''; return; }
      hr=(amt-cost)/(mins/60);
      need='최저임금을 맞추려면 건당 '+won(mw*mins/60+cost)+' 이상이 필요합니다. ';
      if(per) month='주 '+per+'건이면 한 달(4.345주) 약 '+won(amt*per*4.345)+', 3.3% 공제 후 약 '+won(amt*per*4.345*0.967)+'입니다.';
    } else if(m==='hour'){
      var hrs=(parseFloat($('c-clean').value)||0)/60, mv=(parseFloat($('c-move').value)||0)/60, cost2=parseFloat($('c-cost').value)||0;
      if(!hrs){ out.textContent='-'; v.textContent='근무 시간을 입력하세요.'; more.textContent=''; return; }
      hr=(amt*hrs-cost2)/(hrs+mv);
      need='이동·비용을 반영한 실제 시급입니다. ';
    } else {
      var d=parseFloat($('c-days').value)||0, h=parseFloat($('c-hours').value)||0;
      var wk=d*h; if(!wk){ out.textContent='-'; v.textContent='주 근무일과 하루 시간을 입력하세요.'; more.textContent=''; return; }
      var hol= wk>=15 ? Math.min(wk,40)/40*8 : 0;
      var paid=(wk+hol)*4.345;
      hr=amt/paid;
      need='주휴시간 '+hol.toFixed(1)+'시간을 포함해 한 달 약 '+paid.toFixed(0)+'시간으로 나눴습니다. 최저 월급은 약 '+won(paid*mw)+'입니다. ';
    }
    out.textContent=won(hr);
    var diff=hr-mw;
    v.innerHTML = diff>=0 ? '<span class="badge ok">기준 이상</span> 최저임금보다 시간당 '+won(diff)+' 높습니다.'
                          : '<span class="badge bad">최저임금 미달</span> 최저임금보다 시간당 '+won(-diff)+' 낮습니다.';
    more.textContent=need+month;
  }
  f.addEventListener('input',calc); f.addEventListener('change',calc);
  f.addEventListener('submit',function(e){ e.preventDefault(); calc(); });
  calc();
})();
