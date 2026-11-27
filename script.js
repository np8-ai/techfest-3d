// Initialize Lucide Icons
lucide.createIcons();

// ==========================================
// 1. WEB AUDIO SYNTHESIZER FEEDBACK
// ==========================================
let sfxEnabled = true;
let audioContext = null;

function playSynth(freq = 440, duration = 0.08, type = 'sine') {
  if (!sfxEnabled) return;
  try {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioContext.currentTime);
    gain.gain.setValueAtTime(0.04, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + duration);
  } catch (e) {}
}

const sfxToggleBtn = document.getElementById('sfxToggleBtn');
if (sfxToggleBtn) {
  sfxToggleBtn.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    sfxToggleBtn.innerHTML = sfxEnabled 
      ? `<i data-lucide="volume-2" class="w-3.5 h-3.5"></i> SFX: ON` 
      : `<i data-lucide="volume-x" class="w-3.5 h-3.5"></i> SFX: OFF`;
    lucide.createIcons();
    if (sfxEnabled) playSynth(880, 0.1);
  });
}

document.querySelectorAll('button, a').forEach(btn => {
  btn.addEventListener('click', () => playSynth(520, 0.05, 'triangle'));
});


// ==========================================
// 2. THREE.JS 3D SCENE & ENGINE SETUP
// ==========================================
const canvas = document.getElementById('webgl-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x020617, 0.035);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 7);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Responsive Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Ambient & Directional Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const cyanPointLight = new THREE.PointLight(0x00f2fe, 3, 25);
cyanPointLight.position.set(5, 5, 5);
scene.add(cyanPointLight);

const fuchsiaPointLight = new THREE.PointLight(0xd946ef, 3, 25);
fuchsiaPointLight.position.set(-5, -5, 5);
scene.add(fuchsiaPointLight);


// ==========================================
// 3. 3D OBJECTS CREATION
// ==========================================

// A. Quantum Core Sphere (Wireframe + Glow Shell)
const coreGroup = new THREE.Group();
scene.add(coreGroup);

let coreGeometry = new THREE.IcosahedronGeometry(1.6, 2);
const coreMaterial = new THREE.MeshStandardMaterial({
  color: 0x00f2fe,
  wireframe: true,
  roughness: 0.2,
  metalness: 0.9,
  emissive: 0x005577,
  emissiveIntensity: 0.4
});
let coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
coreGroup.add(coreMesh);

// Inner Solid Glowing Core
const innerCoreGeo = new THREE.IcosahedronGeometry(0.8, 1);
const innerCoreMat = new THREE.MeshStandardMaterial({
  color: 0xd946ef,
  roughness: 0.1,
  metalness: 0.8,
  emissive: 0x8800aa,
  emissiveIntensity: 0.6
});
const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
coreGroup.add(innerCore);

// B. Gyroscope Cyber Rings
const ringGeo1 = new THREE.TorusGeometry(2.4, 0.03, 16, 100);
const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00f2fe, transparent: true, opacity: 0.8 });
const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
coreGroup.add(ring1);

const ringGeo2 = new THREE.TorusGeometry(3.0, 0.02, 16, 100);
const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.6 });
const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
ring2.rotation.x = Math.PI / 2.5;
coreGroup.add(ring2);

// C. 3D Particle Cloud / Starfield
const particlesCount = 1200;
const posArray = new Float32Array(particlesCount * 3);
for (let i = 0; i < particlesCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 25;
}
const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
  size: 0.035,
  color: 0x00f2fe,
  transparent: true,
  opacity: 0.75,
  blending: THREE.AdditiveBlending
});
const starField = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(starField);

// D. Robowars Blade Weapon Disc (Spins fast in chapter 2)
const bladeGroup = new THREE.Group();
const bladeGeo = new THREE.CylinderGeometry(1.8, 1.8, 0.08, 6);
const bladeMat = new THREE.MeshStandardMaterial({
  color: 0xff3b30,
  metalness: 0.95,
  roughness: 0.1,
  wireframe: true
});
const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
bladeGroup.add(bladeMesh);
bladeGroup.position.set(0, -10, 0); // Positioned for chapter 2
scene.add(bladeGroup);


// ==========================================
// 4. GSAP SCROLLTRIGGER 3D CAMERA PATH
// ==========================================
gsap.registerPlugin(ScrollTrigger);

// Section 1 -> Section 2 (Hero to Robowars Arena)
gsap.timeline({
  scrollTrigger: {
    trigger: "#robowars",
    start: "top bottom",
    end: "center center",
    scrub: 1.2,
  }
})
.to(camera.position, { x: -3.5, y: -0.5, z: 5.5 })
.to(coreGroup.position, { x: -2.5, y: 0.2, z: 0 }, 0)
.to(coreMaterial.color, { r: 1.0, g: 0.2, b: 0.2 }, 0)
.to(bladeGroup.position, { x: -2.5, y: 0, z: 0.5 }, 0);

// Section 2 -> Section 3 (Robowars to Exhibitions)
gsap.timeline({
  scrollTrigger: {
    trigger: "#exhibitions",
    start: "top bottom",
    end: "center center",
    scrub: 1.2,
  }
})
.to(camera.position, { x: 3.5, y: 0.8, z: 6 })
.to(coreGroup.position, { x: 2.2, y: 0.2, z: 0 }, 0)
.to(coreMaterial.color, { r: 0.8, g: 0.2, b: 0.9 }, 0);

// Section 3 -> Section 4 (Exhibitions to Technoholix)
gsap.timeline({
  scrollTrigger: {
    trigger: "#technoholix",
    start: "top bottom",
    end: "center center",
    scrub: 1.2,
  }
})
.to(camera.position, { x: -3.2, y: -0.2, z: 5 })
.to(coreGroup.position, { x: -2.0, y: 0, z: 0 }, 0)
.to(coreMaterial.color, { r: 0.0, g: 0.9, b: 1.0 }, 0);

// Section 4 -> Section 5 (Technoholix to Passport Access)
gsap.timeline({
  scrollTrigger: {
    trigger: "#passport",
    start: "top bottom",
    end: "center center",
    scrub: 1.2,
  }
})
.to(camera.position, { x: 0, y: 0, z: 7 })
.to(coreGroup.position, { x: 0, y: 2.2, z: -1 }, 0);


// ==========================================
// 5. INTERACTIVE CONTROLS & FUNCTIONS
// ==========================================

// Mouse Movement Parallax
let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth) - 0.5;
  mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// Recenter Camera
const resetBtn = document.getElementById('cameraResetBtn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    playSynth(700, 0.1);
    gsap.to(camera.position, { x: 0, y: 0, z: 7, duration: 1 });
    gsap.to(coreGroup.rotation, { x: 0, y: 0, z: 0, duration: 1 });
  });
}

// Particle Burst Trigger
window.burstParticles = function() {
  playSynth(880, 0.15, 'sawtooth');
  gsap.to(coreGroup.scale, {
    x: 1.4, y: 1.4, z: 1.4,
    duration: 0.2,
    yoyo: true,
    repeat: 1
  });
  particlesMaterial.size = 0.08;
  gsap.to(particlesMaterial, { size: 0.035, duration: 0.8 });
};

// Robowars Weapon Overdrive
let spinnerSpeedMultiplier = 1.0;
window.accelerateSpinner = function(factor) {
  spinnerSpeedMultiplier = factor;
  playSynth(factor > 1 ? 920 : 380, 0.12, 'sawtooth');
  const rpm = factor > 1 ? 16500 : 6000;
  document.getElementById('rpmLabel').textContent = rpm.toLocaleString();
  document.getElementById('rpmBar').style.width = factor > 1 ? '100%' : '40%';
};

// Morph Core Topology in 3D
window.morphCore = function(type) {
  playSynth(640, 0.1, 'sine');
  document.querySelectorAll('.morph-btn').forEach(b => {
    b.className = "morph-btn py-2.5 px-3 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white transition-all";
  });

  coreGroup.remove(coreMesh);
  if (type === 'icosahedron') {
    coreGeometry = new THREE.IcosahedronGeometry(1.6, 2);
    document.getElementById('morph-ico').className = "morph-btn py-2.5 px-3 rounded-xl border border-cyan-400 bg-cyan-500/20 text-cyan-300 font-bold transition-all";
  } else if (type === 'torus') {
    coreGeometry = new THREE.TorusGeometry(1.4, 0.45, 16, 50);
    document.getElementById('morph-torus').className = "morph-btn py-2.5 px-3 rounded-xl border border-purple-400 bg-purple-500/20 text-purple-300 font-bold transition-all";
  } else if (type === 'octahedron') {
    coreGeometry = new THREE.OctahedronGeometry(1.7, 1);
    document.getElementById('morph-octa').className = "morph-btn py-2.5 px-3 rounded-xl border border-emerald-400 bg-emerald-500/20 text-emerald-300 font-bold transition-all";
  }
  coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
  coreGroup.add(coreMesh);
};

// Laser Hue
window.setLaserHue = function(colorHex) {
  playSynth(750, 0.08);
  cyanPointLight.color.setHex(colorHex);
  ringMat1.color.setHex(colorHex);
};

// Passport Form Generation
window.submit3DPass = function() {
  playSynth(960, 0.2, 'sine');
  const name = document.getElementById('passName').value;
  const org = document.getElementById('passOrg').value;
  const track = document.getElementById('passTrack').value;

  document.getElementById('passMeta').textContent = `Attendee: ${name} | Institution: ${org} | Track: ${track}`;
  document.getElementById('passOutput').classList.remove('hidden');

  // 3D celebratory rotation burst
  gsap.to(coreGroup.rotation, { y: coreGroup.rotation.y + Math.PI * 4, duration: 1.5, ease: "power2.out" });
};


// ==========================================
// 6. MAIN 60 FPS RENDER LOOP
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsedTime = clock.getElapsedTime();

  // Core rotations
  coreMesh.rotation.x = elapsedTime * 0.2;
  coreMesh.rotation.y = elapsedTime * 0.25;
  innerCore.rotation.y = -elapsedTime * 0.4;

  // Gyro rings
  ring1.rotation.x = elapsedTime * 0.5;
  ring1.rotation.y = elapsedTime * 0.3;
  ring2.rotation.y = -elapsedTime * 0.4;
  ring2.rotation.z = elapsedTime * 0.2;

  // Blade spinner rotation for Robowars
  bladeGroup.rotation.y += 0.15 * spinnerSpeedMultiplier;

  // Starfield slow drift
  starField.rotation.y = elapsedTime * 0.02;

  // Mouse interactive tilt
  coreGroup.rotation.x += (mouseY * 0.5 - coreGroup.rotation.x) * 0.05;
  coreGroup.rotation.y += (mouseX * 0.5 - coreGroup.rotation.y) * 0.05;

  renderer.render(scene, camera);
}
animate();
