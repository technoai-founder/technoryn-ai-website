(async()=>{
 const hero=document.querySelector('section.hero#home');
 if(!hero||document.querySelector('.reference-cover'))return;
 const oldShowcase=document.querySelector('.reference-scene');
 const chunks=['00','01','02','03','04','05'];
 try{
  const encoded=(await Promise.all(chunks.map(async n=>{
   const r=await fetch('/assets/reference-parts/'+n+'.txt',{cache:'force-cache'});
   if(!r.ok)throw new Error('Artwork part '+n+' could not be loaded');
   return (await r.text()).trim();
  }))).join('');
  if(encoded.length!==40192)throw new Error('Artwork file failed its integrity check');
  const cover=document.createElement('section');
  cover.className='reference-cover';cover.id='home';cover.setAttribute('aria-label','TECHNORYN AI — Ideas made real');
  cover.innerHTML='<h1 class="reference-sr-only">TECHNORYN AI — Building Intelligence. Engineering Tomorrow.</h1><img class="reference-art" width="450" height="799" decoding="async" fetchpriority="high" alt="TECHNORYN AI original complete artwork with flowing white wordmark, peach clouds, streetlamp, power cables, pink vending machine and two characters."><canvas id="reference-cloud-motion" width="450" height="799" aria-hidden="true"></canvas><button id="reference-menu-button" type="button" aria-label="Open navigation" aria-expanded="false"></button><nav id="reference-menu-panel" aria-label="Main navigation" hidden><a href="#about">About</a><a href="#work">Projects</a><a href="#services">Services</a><a href="#vision">Vision</a><a href="#contact">Contact</a></nav>';
  cover.querySelector('.reference-art').src='data:image/webp;base64,'+encoded;
  const style=document.createElement('style');
  style.textContent='.reference-cover{position:relative;width:100%;max-width:941px;margin:0 auto;overflow:hidden;isolation:isolate;background:#79add7;line-height:0;box-shadow:0 18px 55px #23384a12}.reference-art{display:block;width:100%;height:auto;max-width:none}#reference-cloud-motion{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;mix-blend-mode:screen;opacity:.55}.reference-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}#reference-menu-button{position:absolute;right:1.5%;top:1%;width:7%;height:4.2%;z-index:4;border:0;background:transparent;cursor:pointer}#reference-menu-button:focus-visible{outline:3px solid white;outline-offset:2px}#reference-menu-panel{position:absolute;z-index:8;right:2%;top:5.5%;display:flex;flex-direction:column;min-width:155px;padding:8px;border:1px solid #ffffffbb;border-radius:15px;background:#f8fbf7f2;box-shadow:0 12px 34px #18374c33;backdrop-filter:blur(16px);line-height:1.2}#reference-menu-panel[hidden]{display:none}#reference-menu-panel a{padding:12px 14px;border-radius:9px;color:#142532;font-size:13px;font-weight:750}#reference-menu-panel a:hover{background:#dbeaf5}@media(max-width:600px){.reference-cover{width:100%;box-shadow:none}#reference-menu-panel{top:5.3%;right:2%;min-width:145px}}@media(prefers-reduced-motion:reduce){#reference-cloud-motion{display:none}}';
  document.head.appendChild(style);
  hero.replaceWith(cover);
  if(oldShowcase)oldShowcase.remove();
  const topbar=document.querySelector('.topbar');if(topbar)topbar.remove();
  const menuButton=cover.querySelector('#reference-menu-button'),menuPanel=cover.querySelector('#reference-menu-panel');
  menuButton.addEventListener('click',()=>{menuPanel.hidden=!menuPanel.hidden;menuButton.setAttribute('aria-expanded',String(!menuPanel.hidden));menuButton.setAttribute('aria-label',menuPanel.hidden?'Open navigation':'Close navigation')});
  menuPanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menuPanel.hidden=true;menuButton.setAttribute('aria-expanded','false')}));
  document.addEventListener('click',e=>{if(!menuPanel.hidden&&!menuPanel.contains(e.target)&&!menuButton.contains(e.target)){menuPanel.hidden=true;menuButton.setAttribute('aria-expanded','false')}});
  const canvas=cover.querySelector('#reference-cloud-motion'),ctx=canvas.getContext('2d');
  if(ctx&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const zones=[{x:0,y:35,w:450,h:210,s:1,a:.26,v:.23},{x:0,y:445,w:80,h:210,s:.65,a:.22,v:.13},{x:365,y:445,w:85,h:220,s:.7,a:.20,v:.11},{x:0,y:735,w:450,h:64,s:.75,a:.15,v:.09}];
   function puff(x,y,rx,ry,a){const g=ctx.createRadialGradient(x-rx*.2,y-ry*.2,1,x,y,Math.max(rx,ry));g.addColorStop(0,'rgba(255,240,226,'+a+')');g.addColorStop(.48,'rgba(255,186,162,'+(a*.72)+')');g.addColorStop(1,'rgba(240,140,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
   function cloud(x,y,s,a){ctx.save();ctx.globalAlpha=a;ctx.filter='blur(8px)';puff(x,y,38*s,17*s,1);puff(x+28*s,y-9*s,30*s,24*s,.92);puff(x+63*s,y+1*s,40*s,20*s,.82);puff(x+96*s,y+8*s,30*s,15*s,.7);ctx.restore()}
   function draw(t){ctx.clearRect(0,0,450,799);for(const q of zones){ctx.save();ctx.beginPath();ctx.rect(q.x,q.y,q.w,q.h);ctx.clip();const span=q.w+250,px=q.x-125+(t*q.v/1000)%span;cloud(px,q.y+q.h*.55,q.s,q.a);cloud(px-span,q.y+q.h*.68,q.s*.72,q.a*.52);ctx.restore()}requestAnimationFrame(draw)}
   requestAnimationFrame(draw);
  }
 }catch(err){console.error('TECHNORYN reference hero:',err)}
})();