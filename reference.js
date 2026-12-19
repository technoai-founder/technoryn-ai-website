(async()=>{
 const hero=document.querySelector('section.hero#home');
 if(!hero||document.querySelector('.reference-cover'))return;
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
  cover.innerHTML='<div class="reference-frame"><img class="reference-art" width="450" height="799" decoding="async" fetchpriority="high" alt="TECHNORYN AI original artwork with its exact flowing wordmark, peach clouds, streetlamp, cables, vending machine and two characters"><canvas id="reference-cloud-motion" width="450" height="799" aria-hidden="true"></canvas><a class="reference-hotspot reference-logo-link" href="#home" aria-label="TECHNORYN AI home"></a><button class="reference-hotspot reference-menu-button" id="reference-menu-button" type="button" aria-label="Open navigation" aria-expanded="false"></button><a class="reference-hotspot reference-explore" href="#work" aria-label="Explore our work"></a><a class="reference-hotspot reference-contact" href="#contact" aria-label="Get in touch"></a><nav id="reference-menu-panel" aria-label="Main navigation" hidden><a href="#about">About</a><a href="#work">Projects</a><a href="#services">Services</a><a href="#vision">Vision</a><a href="#contact">Contact</a></nav></div></section>';
  const art=cover.querySelector('.reference-art');
  art.src='data:image/webp;base64,'+encoded;
  cover.style.setProperty('--reference-artwork','url("data:image/webp;base64,'+encoded+'")');
  const style=document.createElement('style');
  style.textContent=`
.reference-cover{position:relative;isolation:isolate;width:100%;height:100svh;min-height:560px;overflow:hidden;display:grid;place-items:center;background:#78a9d0}
.reference-cover:before{content:"";position:absolute;z-index:-2;inset:-35px;background-image:var(--reference-artwork);background-size:cover;background-position:center 42%;filter:blur(25px) saturate(1.08);transform:scale(1.08);opacity:.94}
.reference-cover:after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(90deg,#17344a40,transparent 27%,transparent 73%,#17344a40);pointer-events:none}
.reference-frame{position:relative;height:100%;max-height:100svh;aspect-ratio:450/799;width:auto;max-width:100%;overflow:hidden;line-height:0;box-shadow:0 12px 55px #17344a35}
.reference-art{display:block;width:100%;height:100%;object-fit:contain;image-rendering:auto}
#reference-cloud-motion{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;mix-blend-mode:screen;opacity:.58}
.reference-hotspot{position:absolute;z-index:5;display:block;padding:0;border:0;background:transparent;cursor:pointer}
.reference-hotspot:focus-visible{outline:3px solid #fff;outline-offset:2px;border-radius:8px}
.reference-logo-link{left:2%;top:1%;width:27%;height:3.4%}
.reference-menu-button{right:1.8%;top:1%;width:8%;height:3.6%}
.reference-explore{left:6.3%;top:47.5%;width:19%;height:5.1%}
.reference-contact{left:27.5%;top:47.5%;width:17.5%;height:5.1%}
#reference-menu-panel{position:absolute;z-index:9;right:2%;top:5.2%;display:flex;flex-direction:column;min-width:160px;padding:8px;border:1px solid #ffffffc9;border-radius:15px;background:#f8fbf7f5;color:#142532;box-shadow:0 12px 34px #18374c45;backdrop-filter:blur(16px);line-height:1.2}
#reference-menu-panel[hidden]{display:none}
#reference-menu-panel a{padding:12px 14px;border-radius:9px;color:#142532;font:750 13px/1.2 Arial,sans-serif}
#reference-menu-panel a:hover{background:#dbeaf5}
@media(min-width:761px){.reference-frame{height:100svh;max-height:100svh}}
@media(max-width:760px){.reference-cover{height:auto;min-height:0;display:block;overflow:hidden}.reference-cover:before{inset:-20px;background-position:center top}.reference-cover:after{background:linear-gradient(180deg,#17344a10,transparent 60%,#17344a18)}.reference-frame{width:100%;height:auto;max-height:none;aspect-ratio:450/799;box-shadow:none}.reference-art{width:100%;height:100%;object-fit:fill}#reference-menu-panel{top:5%;right:2%;min-width:145px}}

@media(max-width:900px),(hover:none) and (pointer:coarse){
 .reference-cover{display:block;width:100%;height:auto;min-height:0;overflow:hidden;background:#78a9d0}
 .reference-cover:before{inset:-18px;background-size:cover;background-position:center top;filter:blur(18px);opacity:.28}
 .reference-cover:after{display:none}
 .reference-frame{display:block;width:100%;height:auto;max-height:none;max-width:none;aspect-ratio:450/799;box-shadow:none;margin:0 auto}
 .reference-art{display:block;width:100%;height:auto;aspect-ratio:450/799;object-fit:contain}
 #reference-cloud-motion{width:100%;height:100%}
 #reference-menu-panel{top:5%;right:2%;min-width:145px}
}
@media(max-width:430px){
 .reference-cover{width:100vw;max-width:100%;margin:0}
 .reference-frame{width:100%;aspect-ratio:450/799}
 .reference-hotspot{touch-action:manipulation}
}
@media(prefers-reduced-motion:reduce){#reference-cloud-motion{display:none}}
`;
  document.head.appendChild(style);
  hero.replaceWith(cover);
  const topbar=document.querySelector('.topbar');if(topbar)topbar.remove();
  const menuButton=cover.querySelector('#reference-menu-button'),menuPanel=cover.querySelector('#reference-menu-panel');
  menuButton.addEventListener('click',()=>{menuPanel.hidden=!menuPanel.hidden;menuButton.setAttribute('aria-expanded',String(!menuPanel.hidden));menuButton.setAttribute('aria-label',menuPanel.hidden?'Open navigation':'Close navigation')});
  menuPanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menuPanel.hidden=true;menuButton.setAttribute('aria-expanded','false')}));
  document.addEventListener('click',e=>{if(!menuPanel.hidden&&!menuPanel.contains(e.target)&&!menuButton.contains(e.target)){menuPanel.hidden=true;menuButton.setAttribute('aria-expanded','false')}});
  const canvas=cover.querySelector('#reference-cloud-motion'),ctx=canvas.getContext('2d');
  if(ctx&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const clouds=[{y:90,s:.9,a:.25,v:.24,x:-90},{y:250,s:.55,a:.16,v:-.15,x:480},{y:465,s:.5,a:.14,v:.12,x:-100},{y:710,s:.65,a:.19,v:-.09,x:490}];
   function puff(x,y,rx,ry,a){const g=ctx.createRadialGradient(x-rx*.2,y-ry*.2,1,x,y,Math.max(rx,ry));g.addColorStop(0,'rgba(255,241,229,'+a+')');g.addColorStop(.5,'rgba(255,184,160,'+(a*.72)+')');g.addColorStop(1,'rgba(240,137,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
   function puffCloud(x,y,s,a){ctx.save();ctx.globalAlpha=a;ctx.filter='blur(7px)';puff(x,y,37*s,17*s,1);puff(x+28*s,y-9*s,30*s,23*s,.9);puff(x+63*s,y+2*s,40*s,20*s,.8);puff(x+96*s,y+8*s,30*s,15*s,.7);ctx.restore()}
   function draw(t){ctx.clearRect(0,0,450,799);for(const q of clouds){const x=((q.x+t*q.v/1000+550)%1100)-300;puffCloud(x,q.y,q.s,q.a)}requestAnimationFrame(draw)}
   requestAnimationFrame(draw);
  }
 }catch(err){console.error('TECHNORYN reference hero:',err)}
})();