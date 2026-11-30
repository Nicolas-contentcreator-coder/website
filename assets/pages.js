// Shared behaviour for /merken/ and /ugc/: portfolio grid, filters, video modal, hero sound, reveal.
(function(){
  const W = '/assets/work/';
  // Examples grouped like the original portfolio. Add src (mp4 in /assets/work/) to make one playable.
  const groups = {
    fin:  {title:'Accountable', sub:'Finance voor zelfstandigen · NL', clips:[
      {img:'accountable-btw', src:'accountable-btw.mp4', brand:'Accountable', note:'POV: BTW voor Gen Z', lang:'NL'},
      {img:'accountable-ev', src:'accountable-ev.mp4', brand:'Accountable', note:'Elektrische auto', lang:'NL'},
      {img:'accountable-vac', src:'accountable-vac.mp4', brand:'Accountable', note:'Verlof als eenmanszaak', lang:'NL'},
      {img:'accountable-frais', src:'accountable-frais.mp4', brand:'Accountable', note:'Elke kost heeft zijn nut', lang:'FR'}]},
    diy:  {title:'Bouw & DIY', sub:'STROXX · Hubo', clips:[
      {img:'stroxx-boorhamer', src:'stroxx-boorhamer.mp4', brand:'STROXX', note:'Boorhamer · 15,7K views', lang:'NL'},
      {img:'hubo-plug', src:'hubo-plug.mp4', brand:'Hubo', note:'POV: met je pa naar Hubo', lang:'FR'},
      {img:'hubo-pool', src:'hubo-pool.mp4', brand:'Hubo', note:'Groen zwembad', lang:'FR'},
      {img:'hubo-piscine', src:'hubo-piscine.mp4', brand:'Hubo', note:'5 stappen voor je zwembad', lang:'FR'}]},
    food: {title:'Fast food', sub:'Burger King', clips:[
      {img:'burgerking-burger', src:'burgerking-burger.mp4', brand:'Burger King', note:'Stel je burger samen', lang:'FR'},
      {img:'burgerking-pov', src:'burgerking-pov.mp4', brand:'Burger King', note:'POV: je lepel', lang:'FR'}]},
    tech: {title:'Tech & retail', sub:'Coolblue', clips:[
      {img:'coolblue-prix', src:'coolblue-prix.mp4', brand:'Coolblue', note:"Journées prix d'ami", lang:'FR'},
      {img:'coolblue-vr', src:'coolblue-vr.mp4', brand:'Coolblue', note:'VR Chat', lang:'FR'},
      {img:'coolblue-fin', src:'coolblue-fin.mp4', brand:'Coolblue', note:'Attends la fin', lang:'FR'}]},
  };
  const holder = document.getElementById('groups');
  const all = [];
  if (holder) holder.innerHTML = holder.dataset.groups.split(',').map(k=>{
    const g = groups[k]; if(!g) return '';
    return `<div class="group reveal"><div class="group-head"><h3>${g.title}</h3><span>${g.sub}</span></div><div class="row">` +
      g.clips.map(c=>{ const i=all.push(c)-1; return `
      <figure class="clip" data-i="${i}" tabindex="0">
        <div class="phone">
          <span class="lang">${c.lang}</span>
          ${c.src?`<video src="${W}${c.src}" poster="${W}${c.img}.jpg" muted loop playsinline preload="none"></video>`:`<img src="${W}${c.img}.jpg" alt="${c.brand}: ${c.note}" loading="lazy">`}
          ${c.src?'<div class="play"><span></span></div>':''}
        </div>
        <figcaption><b>${c.brand}</b><span>${c.note}</span></figcaption>
      </figure>`;}).join('') + '</div></div>';
  }).join('');
  // playable clips preview silently on hover
  document.querySelectorAll('.clip video').forEach(v=>{
    const f=v.closest('.clip');
    f.addEventListener('mouseenter',()=>{v.play().catch(()=>{}); f.classList.add('playing');});
    f.addEventListener('mouseleave',()=>{v.pause(); f.classList.remove('playing');});
  });
  const grid = holder;

  const modal=document.getElementById('modal'), mp=document.getElementById('modalPhone'), mc=document.getElementById('modalCap');
  const hv=document.getElementById('heroVid'), hs=document.getElementById('heroSound');
  function openClip(src,img,cap){
    mp.innerHTML = src ? `<video src="${src}" poster="${img}" controls autoplay playsinline></video>` : `<img src="${img}" alt="">`;
    mc.textContent = cap; modal.classList.add('open'); hv && hv.pause();
  }
  function closeModal(){ if(!modal.classList.contains('open')) return; modal.classList.remove('open'); mp.innerHTML=''; hv && hv.play().catch(()=>{}); }
  grid && grid.addEventListener('click',e=>{const el=e.target.closest('.clip'); if(!el) return; const c=all[el.dataset.i];
    openClip(c.src?W+c.src:'', W+c.img+'.jpg', c.brand+' · '+c.note);});
  grid && grid.addEventListener('keydown',e=>{if(e.key==='Enter') e.target.closest('.clip')?.click();});
  document.querySelectorAll('.hooks .clip, .feature .clip').forEach(r=>r.addEventListener('click',()=>openClip(r.dataset.src,r.dataset.img,r.dataset.cap)));
  document.querySelectorAll('.result').forEach(r=>r.addEventListener('click',()=>openClip(r.dataset.src,r.dataset.img,r.dataset.cap)));
  document.getElementById('modalClose').onclick=closeModal;
  modal.addEventListener('click',e=>{if(e.target===modal) closeModal();});
  addEventListener('keydown',e=>{if(e.key==='Escape') closeModal();});

  if (hv && hs) hs.onclick=()=>{hv.muted=!hv.muted; if(!hv.muted){hv.currentTime=0;hv.play();} hs.textContent=hv.muted?'🔊 Geluid aan':'🔇 Geluid uit';};

  const h=document.querySelector('header');
  addEventListener('scroll',()=>h.classList.toggle('scrolled',scrollY>8),{passive:true});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
