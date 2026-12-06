
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';

(() => {
  const host =
    document.querySelector('#heroStage') ||
    document.querySelector('.hero');

  if (!host) return;

  // Scene
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x160b08, 0.025);

  const camera = new THREE.PerspectiveCamera(
    42,
    1,
    0.1,
    100
  );

  camera.position.set(0, 0, 9);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power'
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.5)
  );

  renderer.setSize(
    host.clientWidth || window.innerWidth,
    host.clientHeight || 520
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  renderer.domElement.style.cssText = `
    position:absolute;
    inset:0;
    width:100%;
    height:100%;
    z-index:0;
    pointer-events:none;
  `;

  if (getComputedStyle(host).position === 'static') {
    host.style.position = 'relative';
  }

  host.prepend(renderer.domElement);

  // Procedural glossy surface texture
  function createTexture(base, highlight) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;

    const ctx = canvas.getContext('2d');

    const gradient = ctx.createLinearGradient(
      0, 0, 512, 512
    );

    gradient.addColorStop(0, highlight);
    gradient.addColorStop(0.35, base);
    gradient.addColorStop(0.7, '#24100a');
    gradient.addColorStop(1, base);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle flowing surface streaks
    for (let i = 0; i < 22; i++) {
      ctx.beginPath();
      ctx.moveTo(
        Math.random() * 512,
        Math.random() * 512
      );

      ctx.bezierCurveTo(
        Math.random() * 512,
        Math.random() * 512,
        Math.random() * 512,
        Math.random() * 512,
        Math.random() * 512,
        Math.random() * 512
      );

      ctx.strokeStyle = `rgba(255,190,110,${Math.random() * 0.12})`;
      ctx.lineWidth = Math.random() * 8 + 1;
      ctx.stroke();
    }

    // Fine surface grain
    const pixels = ctx.getImageData(0, 0, 512, 512);
    const data = pixels.data;

    for (let i = 0; i < data.length; i += 4) {
      const grain = (Math.random() - 0.5) * 13;
      data[i] += grain;
      data[i + 1] += grain;
      data[i + 2] += grain;
    }

    ctx.putImageData(pixels, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;

    return texture;
  }

  const chocolateTexture = createTexture(
    '#542514',
    '#b36a32'
  );

  const caramelTexture = createTexture(
    '#a75b20',
    '#f5c17a'
  );

  // Lighting
  scene.add(
    new THREE.AmbientLight(0xffd6aa, 1.3)
  );

  const lights = [
    [0xffb45c, 100, 3, 3, 5],
    [0xff702e, 80, -4, -2, 3],
    [0xffe0a1, 110, 0, 5, -3],
    [0x9a542e, 70, 4, -4, -2]
  ];

  lights.forEach(([color, intensity, x, y, z]) => {
    const light = new THREE.PointLight(
      color,
      intensity,
      30
    );

    light.position.set(x, y, z);
    scene.add(light);
  });

  // Materials
  const chocolate = new THREE.MeshPhysicalMaterial({
    color: 0x9b542e,
    map: chocolateTexture,
    metalness: 0.65,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    emissive: 0x301006,
    emissiveIntensity: 0.3
  });

  const caramel = new THREE.MeshPhysicalMaterial({
    color: 0xf0b46a,
    map: caramelTexture,
    metalness: 0.88,
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.08
  });

  const bronze = new THREE.MeshPhysicalMaterial({
    color: 0x98602e,
    metalness: 0.96,
    roughness: 0.2,
    clearcoat: 1
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xe9bb8a,
    metalness: 0.55,
    roughness: 0.08,
    transparent: true,
    opacity: 0.82,
    transmission: 0.15,
    clearcoat: 1
  });

  // Main 3D composition
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.18, 5),
    chocolate
  );

  heroGroup.add(core);

  const innerCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.78, 3),
    caramel
  );

  innerCore.scale.setScalar(0.92);
  heroGroup.add(innerCore);

  // Floating metallic rings
  const rings = [];

  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(
        1.65 + i * 0.18,
        0.035,
        16,
        140
      ),
      i % 2 === 0 ? caramel : bronze
    );

    ring.rotation.set(
      0.6 + i * 0.55,
      0.35 + i * 0.4,
      i * 0.3
    );

    heroGroup.add(ring);
    rings.push(ring);
  }

  // Floating glossy objects
  const floatingObjects = [];

  function addFloatingObject(geometry, material, x, y, z, scale) {
    const mesh = new THREE.Mesh(geometry, material);

    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);

    scene.add(mesh);

    floatingObjects.push({
      mesh,
      x,
      y,
      speed: 0.35 + Math.random() * 0.5,
      offset: Math.random() * 6
    });
  }

  addFloatingObject(
    new THREE.DodecahedronGeometry(0.65, 1),
    caramel, -3.1, 1.3, -1.5, 0.85
  );

  addFloatingObject(
    new THREE.OctahedronGeometry(0.65, 2),
    glass, 3.1, -1.3, -1, 0.9
  );

  addFloatingObject(
    new THREE.TorusGeometry(0.75, 0.12, 18, 80),
    bronze, -3.4, -1.5, -2, 0.9
  );

  addFloatingObject(
    new THREE.IcosahedronGeometry(0.48, 2),
    chocolate, 3.3, 1.7, -2, 1
  );

  addFloatingObject(
    new THREE.TorusKnotGeometry(0.45, 0.12, 100, 12),
    caramel, 2.7, 2.5, -3, 0.8
  );

  // Golden atmospheric particles
  const count = window.innerWidth < 600 ? 300 : 650;
  const particlePositions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    particlePositions[i * 3] =
      (Math.random() - 0.5) * 16;

    particlePositions[i * 3 + 1] =
      (Math.random() - 0.5) * 11;

    particlePositions[i * 3 + 2] =
      (Math.random() - 0.5) * 8;
  }

  const particleGeometry = new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(particlePositions, 3)
  );

  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0xffc27a,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    })
  );

  scene.add(particles);

  // Mouse and touch movement
  const pointer = { x: 0, y: 0 };

  window.addEventListener('pointermove', event => {
    pointer.x =
      (event.clientX / window.innerWidth - 0.5) * 0.4;

    pointer.y =
      (event.clientY / window.innerHeight - 0.5) * 0.3;
  }, { passive: true });

  // Responsive rendering
  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);

  // Animation
  const clock = new THREE.Clock();

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let animationId;

  function animate() {
    animationId = requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    if (!reducedMotion) {
      heroGroup.rotation.y = time * 0.16 + pointer.x;
      heroGroup.rotation.x =
        Math.sin(time * 0.3) * 0.1 + pointer.y;

      heroGroup.position.y =
        Math.sin(time * 0.7) * 0.12;

      innerCore.rotation.y = -time * 0.25;
      innerCore.rotation.x = time * 0.18;

      rings.forEach((ring, index) => {
        ring.rotation.z += 0.001 * (index + 1);
      });

      floatingObjects.forEach(item => {
        const { mesh, x, y, speed, offset } = item;

        mesh.position.y =
          y + Math.sin(time * speed + offset) * 0.22;

        mesh.rotation.x += 0.003;
        mesh.rotation.y += 0.005;
      });

      particles.rotation.y = time * 0.015;

      camera.position.x +=
        (pointer.x * 0.5 - camera.position.x) * 0.025;

      camera.position.y +=
        (-pointer.y * 0.5 - camera.position.y) * 0.025;
    }

    renderer.render(scene, camera);
  }

  resize();
  animate();

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(animationId);
    observer.disconnect();
    renderer.dispose();
    chocolateTexture.dispose();
    caramelTexture.dispose();
    particleGeometry.dispose();
  }, { once: true });
})();
    
