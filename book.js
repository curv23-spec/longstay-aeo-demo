// 예약 카드: 최소 숙박일 미만으로는 줄일 수 없다 (시연용 · 실제 예약 없음)
(()=>{
  const b=document.querySelector('.book'),d=b.dataset;
  const min=+d.min,max=+d.max,price=+d.price,disc=+(d.disc||0),gMax=+d.guests;
  const start=new Date(d.checkin+'T00:00:00');
  let n=min,g=1;
  const $=s=>b.querySelector(s);
  const fmt=x=>'CA$'+Math.round(x).toLocaleString('en-CA');
  const day=x=>x.toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  $('#ci').textContent=day(start);
  function draw(){
    const out=new Date(start);out.setDate(out.getDate()+n);
    $('#co').textContent=day(out);
    $('#nights').value=$('#nights').textContent=n+' nights';
    $('#guests').value=$('#guests').textContent=g+(g>1?' guests':' guest');
    $('#nm').disabled=n<=min;$('#np').disabled=n>=max;
    $('#gm').disabled=g<=1;$('#gp').disabled=g>=gMax;
    $('#hint').textContent=n<=min?`This home only accepts stays of ${min} nights or more.`:'';
    const base=price*n,off=disc&&n>=28?base*disc/100:0;
    $('#sum').innerHTML=`<div><span>${fmt(price)} × ${n} nights</span><span>${fmt(base)}</span></div>`+
      (off?`<div class="disc"><span>${disc}% off · 28+ nights</span><span>−${fmt(off)}</span></div>`:'')+
      `<div class="tot"><span>Total (CAD)</span><span>${fmt(base-off)}</span></div>`;
    $('#toast').hidden=true;
  }
  $('#nm').onclick=()=>{if(n>min){n--;draw()}};
  $('#np').onclick=()=>{if(n<max){n++;draw()}};
  $('#gm').onclick=()=>{if(g>1){g--;draw()}};
  $('#gp').onclick=()=>{if(g<gMax){g++;draw()}};
  $('#cta').onclick=()=>{$('#toast').hidden=false};
  draw();
})();
