(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Gentle pointer parallax. Disabled for touch and reduced-motion users.
  const stage = document.getElementById('heroStage');
  const orb = document.getElementById('heroOrb');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && orb && window.matchMedia('(pointer:fine)').matches && !reduceMotion) {
    stage.addEventListener('pointermove', event => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      orb.style.transform = `translate3d(${x * 22}px, ${y * 18 - 8}px, 0) rotateX(${-y * 12}deg) rotateY(${x * 16}deg)`;
    });
    stage.addEventListener('pointerleave', () => { orb.style.transform = ''; });
  }

  // Add a lightweight Three.js particle field when WebGL and the CDN are available.
  // The CSS orb remains the graceful fallback if the library cannot load.
  const stageCanvasHost = document.getElementById('heroStage');
  if (!stageCanvasHost || reduceMotion) return;
  const script = document.createElement('script');
  script.type = 'module';
  script.textContent = `
    import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';
    const host = document.getElementById('heroStage');
    if (!host || !window.WebGLRenderingContext) throw new Error('WebGL unavailable');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.z = 8;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    Object.assign(renderer.domElement.style, { position:'absolute', inset:'0', width:'100%', height:'100%', pointerEvents:'none', zIndex:'1' });
    host.appendChild(renderer.domElement);
    const geometry = new THREE.BufferGeometry();
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i=0; i<count; i++) {
      const radius = 2.2 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      positions[i*3] = Math.cos(angle) * radius;
      positions[i*3+1] = (Math.random() - .5) * 5.5;
      positions[i*3+2] = (Math.random() - .5) * 3;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color:0xe4b47e, size:0.022, transparent:true, opacity:.68, sizeAttenuation:true });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    const light = new THREE.PointLight(0xe6ae76, 12, 15);
    light.position.set(2, 2, 4); scene.add(light);
    const clock = new THREE.Clock();
    function resize() {
      const w = host.clientWidth, h = host.clientHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    }
    window.addEventListener('resize', resize, { passive:true });
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      particles.rotation.y = t * .035;
      particles.rotation.x = Math.sin(t * .12) * .06;
      renderer.render(scene, camera);
    }
    animate();
  `;
  document.body.appendChild(script);
})();
