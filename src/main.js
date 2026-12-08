import './style.css';

async function startApp() {
  const [
    THREE,
    controlsModule,
    gsapModule,
    scrollTriggerModule
  ] = await Promise.all([
    import('three'),
    import('three/addons/controls/OrbitControls.js'),
    import('gsap'),
    import('gsap/ScrollTrigger')
  ]);

  const { OrbitControls } = controlsModule;
  const gsap = gsapModule.gsap;
  const { ScrollTrigger } = scrollTriggerModule;

  gsap.registerPlugin(ScrollTrigger);

  


// ==========================================
// 1. СЦЕНА
// ==========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080c0a);

// ==========================================
// 2. КАМЕРА
// ==========================================

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 3.5, 10);
camera.lookAt(0, 0, 0);

// ==========================================
// 3. РЕНДЕРЕР
// ==========================================

const mobileQuery = window.matchMedia('(max-width: 768px)');

const renderer = new THREE.WebGLRenderer({
  antialias: !mobileQuery.matches,
  powerPreference: 'high-performance'
});

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(
  Math.min(
    window.devicePixelRatio,
    mobileQuery.matches ? 1.5 : 2
  )
);

renderer.shadowMap.enabled = !mobileQuery.matches;
renderer.shadowMap.type = THREE.PCFShadowMap;

document.querySelector('#webgl').appendChild(renderer.domElement);

// ==========================================
// 4. КОНТЕЙНЕР І МАТЕРІАЛИ
// ==========================================

const container = new THREE.Group();

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x174b38,
  metalness: 0.65,
  roughness: 0.38
});

const ribMaterial = new THREE.MeshStandardMaterial({
  color: 0x236b4d,
  metalness: 0.7,
  roughness: 0.35
});

const frameMaterial = new THREE.MeshStandardMaterial({
  color: 0x8a9690,
  metalness: 0.85,
  roughness: 0.25
});

const doorMaterial = new THREE.MeshStandardMaterial({
  color: 0x123e30,
  metalness: 0.65,
  roughness: 0.4
});

const cornerMaterial = new THREE.MeshStandardMaterial({
  color: 0x89958f,
  metalness: 0.9,
  roughness: 0.3
});

const darkMetalMaterial = new THREE.MeshStandardMaterial({
  color: 0x101512,
  metalness: 0.5,
  roughness: 0.8
});

const scratchMaterial = new THREE.MeshStandardMaterial({
  color: 0x52645b,
  metalness: 0.8,
  roughness: 0.65
});

// ==========================================
// 5. ФУНКЦІЯ СТВОРЕННЯ КОРОБОК
// ==========================================

function createBox(width, height, depth, material, x, y, z) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const mesh = new THREE.Mesh(geometry, material);

  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  container.add(mesh);

  return mesh;
}

// ==========================================
// 6. КУТОВІ ФІТИНГИ
// ==========================================

function createCornerCasting(x, y, z) {
  const casting = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.22),
    cornerMaterial
  );

  body.castShadow = true;
  body.receiveShadow = true;
  casting.add(body);

  // Темна вставка на зовнішній поверхні
  const hole = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.07, 0.01),
    darkMetalMaterial
  );

  hole.position.z = 0.116;
  casting.add(hole);

  casting.position.set(x, y, z);
  container.add(casting);
}

// ==========================================
// 7. ОСНОВНИЙ КОРПУС
// ==========================================

createBox(4.2, 1.6, 1.8, bodyMaterial, 0, 0, 0);

// ==========================================
// 8. БОКОВІ РЕБРИСТІ СТІНКИ
// ==========================================

for (let i = 0; i < 35; i++) {
  const x = -2.05 + i * 0.12;

  // Ліва стінка
  createBox(0.045, 1.52, 0.07, ribMaterial, x, 0, -0.92);

  // Права стінка
  createBox(0.045, 1.52, 0.07, ribMaterial, x, 0, 0.92);
}

// ==========================================
// 9. ТОРЦЕВА СТІНКА НАВПРОТИ ДВЕРЕЙ
// ==========================================

// Основа торцевої стінки
createBox(
  0.06,
  1.52,
  1.8,
  bodyMaterial,
  -2.1,
  0,
  0
);

// Вертикальні ребра торцевої стінки
for (let i = 0; i < 15; i++) {
  const z = -0.82 + i * 0.117;

  createBox(
    0.08,
    1.52,
    0.045,
    ribMaterial,
    -2.12,
    0,
    z
  );
}

// ==========================================
// 10. ПОПЕРЕЧНІ РЕБРА ДАХУ
// ==========================================

for (let i = 0; i < 35; i++) {
  const x = -2.0 + i * 0.118;

  createBox(
    0.045,
    0.045,
    1.75,
    ribMaterial,
    x,
    0.81,
    0
  );
}

// ==========================================
// 11. МЕТАЛЕВІ БАЛКИ
// ==========================================

// Бокові верхні та нижні балки
createBox(4.25, 0.09, 0.09, frameMaterial, 0, 0.8, -0.92);
createBox(4.25, 0.09, 0.09, frameMaterial, 0, 0.8, 0.92);

createBox(4.25, 0.09, 0.09, frameMaterial, 0, -0.8, -0.92);
createBox(4.25, 0.09, 0.09, frameMaterial, 0, -0.8, 0.92);

// Торцеві балки
createBox(0.12, 0.09, 1.9, frameMaterial, -2.1, 0.8, 0);
createBox(0.12, 0.09, 1.9, frameMaterial, -2.1, -0.8, 0);

// ==========================================
// 12. КУТОВІ ВЕРТИКАЛЬНІ СТІЙКИ
// ==========================================

for (const x of [-2.1, 2.1]) {
  for (const z of [-0.93, 0.93]) {
    createBox(0.12, 1.7, 0.12, frameMaterial, x, 0, z);
  }
}

// ==========================================
// 13. ЗАДНІ ДВЕРІ
// ==========================================

createBox(0.06, 1.48, 0.84, doorMaterial, 2.14, 0, -0.43);
createBox(0.06, 1.48, 0.84, doorMaterial, 2.14, 0, 0.43);

// Ребра дверей
for (let i = 0; i < 8; i++) {
  const z = -0.79 + i * 0.225;

  createBox(0.025, 1.42, 0.035, ribMaterial, 2.18, 0, z);
}

// ==========================================
// 14. КУТОВІ ФІТИНГИ — 8 ШТУК
// ==========================================

for (const x of [-2.1, 2.1]) {
  for (const z of [-0.93, 0.93]) {
    createCornerCasting(x, 0.8, z);
    createCornerCasting(x, -0.8, z);
  }
}

// ==========================================
// 15. ЗАМКИ ДВЕРЕЙ
// ==========================================

function createLock(z) {
  const geometry = new THREE.CylinderGeometry(
    0.035,
    0.035,
    1.35,
    12
  );

  const lock = new THREE.Mesh(geometry, frameMaterial);

  lock.position.set(2.22, 0, z);
  lock.castShadow = true;

  container.add(lock);
}

createLock(-0.43);
createLock(0.43);

// ==========================================
// 16. ЛОГОТИП AP LOGISTICS
// ==========================================

const labelCanvas = document.createElement('canvas');
labelCanvas.width = 1024;
labelCanvas.height = 512;

const ctx = labelCanvas.getContext('2d');

ctx.fillStyle = '#102c22';
ctx.fillRect(0, 0, 1024, 512);

ctx.fillStyle = '#00e676';
ctx.fillRect(50, 50, 924, 8);

ctx.fillStyle = '#ffffff';
ctx.font = 'bold 105px Arial';
ctx.fillText('AP', 65, 205);

ctx.font = 'bold 65px Arial';
ctx.fillText('LOGISTICS', 65, 295);

ctx.fillStyle = '#00e676';
ctx.font = 'bold 28px Arial';
ctx.fillText('GLOBAL CARGO TRANSPORT', 65, 365);

ctx.fillStyle = '#ffffff';
ctx.font = '28px monospace';
ctx.fillText('APLU 2026128', 65, 440);

const labelTexture = new THREE.CanvasTexture(labelCanvas);
labelTexture.colorSpace = THREE.SRGBColorSpace;

const labelMaterial = new THREE.MeshBasicMaterial({
  map: labelTexture,
  side: THREE.DoubleSide
});

const labelGeometry = new THREE.PlaneGeometry(1.5, 0.75);
const label = new THREE.Mesh(labelGeometry, labelMaterial);

label.position.set(-0.5, 0.15, 0.968);
container.add(label);

// ==========================================
// 17. МЕТАЛЕВІ БОЛТИ
// ==========================================

const boltMaterial = new THREE.MeshStandardMaterial({
  color: 0xc2c9c5,
  metalness: 0.95,
  roughness: 0.2
});

function createBolt(x, y, z) {
  const geometry = new THREE.SphereGeometry(0.025, 12, 12);
  const bolt = new THREE.Mesh(geometry, boltMaterial);

  bolt.position.set(x, y, z);
  bolt.castShadow = true;

  container.add(bolt);
}

for (let y of [-0.65, 0.65]) {
  for (let z of [-0.78, -0.08, 0.08, 0.78]) {
    createBolt(2.225, y, z);
  }
}


// ==========================================
// 18. ЗАВІСИ ДВЕРЕЙ
// ==========================================

function createHinge(y, z) {
  const geometry = new THREE.CylinderGeometry(
    0.045,
    0.045,
    0.2,
    16
  );

  const hinge = new THREE.Mesh(geometry, frameMaterial);

  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(2.2, y, z);

  hinge.castShadow = true;
  container.add(hinge);
}

for (let y of [-0.5, 0, 0.5]) {
  createHinge(y, -0.88);
  createHinge(y, 0.88);
}


// ==========================================
// 19. РОЗТАШУВАННЯ КОНТЕЙНЕРА
// ==========================================

container.position.set(2.2, 1.3, 0);
container.rotation.y = -0.35;
container.scale.set(1.8, 1.8, 1.8);

// Окрема група для автоматичного обертання
const modelGroup = new THREE.Group();
modelGroup.add(container);
scene.add(modelGroup);

// ==========================================
// 20. АНІМАЦІЯ ПОЯВИ
// ==========================================

// Анімуємо появу зовнішньої групи,
// не змінюючи масштаб самого контейнера

const getModelScale = () => {
  return mobileQuery.matches ? 0.55 : 1;
};

modelGroup.scale.set(0.01, 0.01, 0.01);

gsap.to(modelGroup.scale, {
  x: getModelScale(),
  y: getModelScale(),
  z: getModelScale(),
  duration: 2,
  ease: 'power3.out',
  delay: 0.3
});

// ==========================================
// 21. АНІМАЦІЯ ПРИ ПРОКРУЧУВАННІ
// ==========================================

const scrollAnimation = gsap.timeline({
  scrollTrigger: {
    trigger: 'main',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1,
    invalidateOnRefresh: true
  }
});

scrollAnimation
  .fromTo(container.rotation,
    { y: -0.35, x: 0 },
    { y: Math.PI * 2, x: 0.15, ease: 'none' },
    0
  )
  .fromTo(container.position,
    { x: 2.2, y: 1.3 },
    { x: 1.5, y: -0.5, ease: 'none' },
    0
  )
  .fromTo(container.scale,
    { x: 1.8, y: 1.8, z: 1.8 },
    { x: 0.8, y: 0.8, z: 0.8, ease: 'none' },
    0
  );

// ==========================================
// 22. АНІМАЦІЯ ТЕКСТУ
// ==========================================

gsap.from('.hero-content > *', {
  opacity: 0,
  y: 40,
  duration: 1,
  stagger: 0.15,
  ease: 'power3.out'
});

gsap.from('.about-heading, .about-description', {
  scrollTrigger: {
    trigger: '.about',
    start: 'top 70%'
  },
  opacity: 0,
  y: 60,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out'
});

gsap.from('.about-stat', {
  scrollTrigger: {
    trigger: '.about-bottom',
    start: 'top 85%'
  },
  opacity: 0,
  y: 35,
  duration: 0.8,
  stagger: 0.15,
  ease: 'power3.out'
});

gsap.from('.service-card', {
  scrollTrigger: {
    trigger: '.services-grid',
    start: 'top 80%'
  },
  opacity: 0,
  y: 70,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out'
});


document.querySelectorAll('.stat-value').forEach((counter) => {
  const target = Number(counter.dataset.target);

  const counterData = { value: 0 };

  gsap.to(counterData, {
    value: target,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.statistics',
      start: 'top 75%',
      once: true
    },
    onUpdate: () => {
      counter.textContent = Math.round(counterData.value);
    }
  });
});


// ==========================================
// 23. ОСВІТЛЕННЯ
// ==========================================

const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 8, 5);
directionalLight.castShadow = !mobileQuery.matches;

directionalLight.shadow.mapSize.width = mobileQuery.matches ? 512 : 1024;
directionalLight.shadow.mapSize.height = mobileQuery.matches ? 512 : 1024;

directionalLight.shadow.camera.left = -10;
directionalLight.shadow.camera.right = 10;
directionalLight.shadow.camera.top = 10;
directionalLight.shadow.camera.bottom = -10;

directionalLight.shadow.bias = -0.0001;

scene.add(directionalLight);

// ==========================================
// 24. ПІДЛОГА
// ==========================================

const floorGeometry = new THREE.PlaneGeometry(30, 30);

const floorMaterial = new THREE.MeshStandardMaterial({
  color: 0x080c0a,
  roughness: 0.85,
  metalness: 0.15
});

const floor = new THREE.Mesh(floorGeometry, floorMaterial);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.7;
floor.receiveShadow = true;

scene.add(floor);

// ==========================================
// 25. ЗЕЛЕНЕ НЕОНОВЕ ОСВІТЛЕННЯ
// ==========================================

const greenLight = new THREE.PointLight(0x00ff88, 45, 15);
greenLight.position.set(2, 2.5, 3);
scene.add(greenLight);

const secondaryGreenLight = new THREE.PointLight(0x00e676, 25, 10);
secondaryGreenLight.position.set(-3, 1, -2);
scene.add(secondaryGreenLight);

gsap.to(greenLight, {
  intensity: 65,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

// ==========================================
// 26. КЕРУВАННЯ МИШКОЮ
// ==========================================

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const clock = new THREE.Clock();
let autoRotationSpeed = 0.25;

// ==========================================
// 27. АНІМАЦІЯ СЦЕНИ
// ==========================================

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();

  // Автоматичне обертання контейнера
  modelGroup.rotation.y += autoRotationSpeed * delta;

  controls.update();

  renderer.render(scene, camera);
}

animate();


 // ==========================================
 // 28. АДАПТАЦІЯ ДО РОЗМІРУ ЕКРАНУ
 // ==========================================

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  if (mobileQuery.matches) {
    camera.position.set(0, 4, 13);
  } else {
    camera.position.set(0, 3.5, 10);
  }

  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

  renderer.setPixelRatio(
    Math.min(
      window.devicePixelRatio,
      mobileQuery.matches ? 1.5 : 2
    )
  );

  renderer.shadowMap.enabled = !mobileQuery.matches;
  directionalLight.castShadow = !mobileQuery.matches;

  // Закриваємо мобільне меню при переході на десктоп
  if (window.innerWidth > 768) {
    navigation.classList.remove('is-open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  ScrollTrigger.refresh();
});


// ==========================================
// 29. МОБІЛЬНА НАВІГАЦІЯ
// ==========================================

const menuToggle = document.querySelector('#menuToggle');
const navigation = document.querySelector('#navigation');

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');

  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});


// ==========================================
// 30. ОНОВЛЕННЯ SCROLLTRIGGER
// ==========================================

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
}

startApp().catch((error) => {
  console.error('Application initialization failed:', error);
});