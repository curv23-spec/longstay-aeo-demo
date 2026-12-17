// 시연용 숙소 페이지 공통 동작: 아이콘 · 사진 갤러리 · 예약 카드 (실제 예약 없음)
(()=>{
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

  /* 아이콘: <i data-i="이름"></i> → 선 아이콘 */
  const P={
    parking:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
    hottub:'<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M8 9c0-1.5 1-1.5 1-3s-1-1.5-1-3M12 9c0-1.5 1-1.5 1-3s-1-1.5-1-3M16 9c0-1.5 1-1.5 1-3s-1-1.5-1-3"/>',
    sauna:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18M8 14v6M16 14v6M9 10c0-1 .8-1 .8-2S9 7 9 6M14 10c0-1 .8-1 .8-2s-.8-1-.8-2"/>',
    pool:'<path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"/>',
    gym:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
    wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
    tv:'<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8"/>',
    ac:'<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1L19.1 4.9"/><path d="M9 3l3 3 3-3M9 21l3-3 3 3"/>',
    elevator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 9l3-3 3 3M9 15l3 3 3-3"/>',
    alarm:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2"/>',
    washer:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M4 6h16M8 4h.01"/>',
    dryer:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M4 6h16M10 13a2 2 0 0 1 4 0"/>',
    kitchen:'<path d="M7 2v8a2 2 0 0 0 2 2v10M11 2v6M7 6h4M17 2c-2 1-3 4-3 7h3v13"/>',
    desk:'<rect x="4" y="4" width="16" height="10" rx="1"/><path d="M12 14v4M8 21h8"/>',
    train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".8"/><circle cx="15" cy="14" r=".8"/>',
    tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
    bed:'<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="1.6"/>',
    sofa:'<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 12a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 17v2M19 17v2"/>',
    star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    pin:'<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    broom:'<path d="M14 3l-4 9M7 12h8l2 9H5z"/>',
    calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    x:'<path d="M5 5l14 14M19 5L5 19"/>'
  };
  $$('i[data-i]').forEach(e=>{e.outerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[e.dataset.i]||''}</svg>`});

  /* 갤러리: data-photos="파일|설명;…" 앞 5장은 그리드, 전체는 사진 모두 보기 */
  const g=$('.gal');
  if(g){
    const base=g.dataset.base||'img/';
    const ph=g.dataset.photos.split(';').map(s=>{const [f,c]=s.split('|');return {src:base+(f.includes('.')?f:f+'.svg'),c}});
    g.innerHTML=ph.slice(0,5).map((p,i)=>`<button type="button" data-k="${i}" aria-label="${p.c}"><img src="${p.src}" alt="${p.c}"></button>`).join('')+
      `<span class="all" role="button" tabindex="0"><svg class="i" viewBox="0 0 24 24" style="width:16px;height:16px">${P.grid}</svg>Show all photos</span>`;
    const dim=document.createElement('div');dim.className='ph-dim';dim.setAttribute('role','dialog');dim.setAttribute('aria-modal','true');dim.setAttribute('aria-label','All photos');
    dim.innerHTML=`<div class="ph-top"><button type="button" aria-label="Close"><svg class="i" viewBox="0 0 24 24">${P.x}</svg></button><span class="note">${g.dataset.note||'사진은 시연용 일러스트입니다'}</span></div>
      <div class="ph-list">${ph.map((p,i)=>`<figure id="ph${i}"><img src="${p.src}" alt="${p.c}" loading="lazy"><figcaption>${p.c}</figcaption></figure>`).join('')}</div>`;
    document.body.appendChild(dim);
    let back=null;
    const open=k=>{back=document.activeElement;dim.classList.add('on');document.body.style.overflow='hidden';$('.ph-top button',dim).focus();
      if(k>0)$('#ph'+k,dim).scrollIntoView({block:'center'});else dim.scrollTop=0};
    const close=()=>{dim.classList.remove('on');document.body.style.overflow='';back&&back.focus()};
    $$('button',g).forEach(b=>b.onclick=()=>open(+b.dataset.k));
    const all=$('.all',g);all.onclick=()=>open(0);all.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();open(0)}};
    $('.ph-top button',dim).onclick=close;
    addEventListener('keydown',e=>{if(e.key=='Escape'&&dim.classList.contains('on'))close()});
  }

  /* 예약 카드: 최소 숙박일 미만으로는 줄일 수 없다 */
  const b=$('.book');if(!b)return;
  const d=b.dataset,min=+d.min,max=+d.max,price=+d.price,disc=+(d.disc||0),gMax=+d.guests;
  const start=new Date(d.checkin+'T00:00:00');
  let n=min,gs=1;
  const fmt=x=>'CA$'+Math.round(x).toLocaleString('en-CA');
  const day=x=>x.toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'});
  $('#ci',b).textContent=day(start);
  function draw(){
    const out=new Date(start);out.setDate(out.getDate()+n);
    $('#co',b).textContent=day(out);
    $('#nights',b).textContent=n+' nights';
    $('#guests',b).textContent=gs+(gs>1?' guests':' guest');
    $('#nm',b).disabled=n<=min;$('#np',b).disabled=n>=max;
    $('#gm',b).disabled=gs<=1;$('#gp',b).disabled=gs>=gMax;
    $('#hint',b).textContent=n<=min?`This home only accepts stays of ${min} nights or more.`:'';
    const base=price*n,off=disc&&n>=28?base*disc/100:0;
    $('#sum',b).innerHTML=`<div><span>${fmt(price)} × ${n} nights</span><span>${fmt(base)}</span></div>`+
      (off?`<div class="disc"><span>Monthly discount · ${disc}%</span><span>−${fmt(off)}</span></div>`:'')+
      `<div class="tot"><span>Total (CAD)</span><span>${fmt(base-off)}</span></div>`;
    $('#toast',b).hidden=true;
  }
  $('#nm',b).onclick=()=>{if(n>min){n--;draw()}};
  $('#np',b).onclick=()=>{if(n<max){n++;draw()}};
  $('#gm',b).onclick=()=>{if(gs>1){gs--;draw()}};
  $('#gp',b).onclick=()=>{if(gs<gMax){gs++;draw()}};
  $('#cta',b).onclick=()=>{$('#toast',b).hidden=false};
  draw();
})();
