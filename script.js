console.log("Portfolio Script Booting...");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = window.matchMedia("(hover: none)").matches;
function locomotive() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: !prefersReducedMotion,
    smoothMobile: false,
  });
  window._locoScroll = locoScroll;
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },

    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },

    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}
locomotive();


// --- Starfield Animation ---
const starsCanvas = document.getElementById("starsCanvas");
const starsCtx = starsCanvas.getContext("2d");
starsCanvas.width = window.innerWidth;
starsCanvas.height = window.innerHeight;

let stars = [];
const numStars = 800; // Massively increased density
let mouse = { x: -1000, y: -1000 };

const starColors = [
  "rgba(255, 255, 255, ",
  "rgba(200, 220, 255, ", // Light blue cosmic tint
  "rgba(241, 241, 241, "  // Base #f1f1f1
];

class Star {
  constructor() {
    this.x = Math.random() * starsCanvas.width;
    this.y = Math.random() * starsCanvas.height;
    this.radius = Math.random() * 1.5 + 0.3; // More varied sizes
    this.vx = (Math.random() - 0.5) * 0.8; // Slightly faster drift
    this.vy = (Math.random() - 0.5) * 0.8;
    this.baseAlpha = Math.random() * 0.6 + 0.2;
    this.colorBase = starColors[Math.floor(Math.random() * starColors.length)];
    this.twinkleSpeed = Math.random() * 0.03 + 0.01;
    this.angle = Math.random() * Math.PI * 2;
  }
  draw() {
    starsCtx.beginPath();
    starsCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    // Oscillating alpha for twinkling effect
    let currentAlpha = this.baseAlpha + Math.sin(this.angle) * 0.3;
    starsCtx.fillStyle = this.colorBase + currentAlpha + ")";
    starsCtx.fill();
    starsCtx.closePath();
  }
  update() {
    this.angle += this.twinkleSpeed;

    this.x += this.vx;
    this.y += this.vy;

    // Wrap around screen instead of bouncing for a more continuous flow
    if (this.x < 0) this.x = starsCanvas.width;
    if (this.x > starsCanvas.width) this.x = 0;
    if (this.y < 0) this.y = starsCanvas.height;
    if (this.y > starsCanvas.height) this.y = 0;

    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    let maxDist = 110; // Larger repulsion field for bigger "splash"

    if (distance < maxDist) {
      let force = (maxDist - distance) / maxDist;
      let forceX = (dx / distance) * force * 5; // Stronger push
      let forceY = (dy / distance) * force * 5;
      this.x -= forceX;
      this.y -= forceY;
    }
  }
}

function initStars() {
  stars = [];
  for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
  }
}

let animationFrameId;
function animateStars() {
  // Trail effect matching #0e0e0e (rgb: 14,14,14) background
  starsCtx.fillStyle = 'rgba(14, 14, 14, 0.4)';
  starsCtx.fillRect(0, 0, starsCanvas.width, starsCanvas.height);

  for (let star of stars) {
    star.update();
    star.draw();
  }
  animationFrameId = requestAnimationFrame(animateStars);
}

initStars();
if (prefersReducedMotion) {
  starsCtx.fillStyle = 'rgb(14, 14, 14)';
  starsCtx.fillRect(0, 0, starsCanvas.width, starsCanvas.height);
  for (let star of stars) star.draw();
} else {
  animateStars();
}

window.addEventListener("resize", () => {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
  initStars();
});

starsCanvas.parentElement.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});
starsCanvas.parentElement.addEventListener("mouseleave", () => {
  mouse.x = -1000;
  mouse.y = -1000;
});
starsCanvas.parentElement.addEventListener("touchstart", (e) => {
  if (!e.touches.length) return;
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
}, { passive: true });
starsCanvas.parentElement.addEventListener("touchmove", (e) => {
  if (!e.touches.length) return;
  mouse.x = e.touches[0].clientX;
  mouse.y = e.touches[0].clientY;
}, { passive: true });
starsCanvas.parentElement.addEventListener("touchend", () => {
  mouse.x = -1000;
  mouse.y = -1000;
}, { passive: true });
starsCanvas.parentElement.addEventListener("touchcancel", () => {
  mouse.x = -1000;
  mouse.y = -1000;
}, { passive: true });

// --- Landing Page Transition ---
// Stop locoScroll on load
if (window._locoScroll) {
  window._locoScroll.stop();
}

const enterBtn = document.getElementById("enterBtn");
if (enterBtn) {
  const updateEnterBtnGlow = (clientX, clientY) => {
    const rect = enterBtn.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    enterBtn.style.setProperty("--x", `${x}px`);
    enterBtn.style.setProperty("--y", `${y}px`);
  };
  enterBtn.addEventListener("mousemove", (e) => updateEnterBtnGlow(e.clientX, e.clientY));
  enterBtn.addEventListener("touchstart", (e) => {
    if (e.touches.length) updateEnterBtnGlow(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  enterBtn.addEventListener("touchmove", (e) => {
    if (e.touches.length) updateEnterBtnGlow(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
}

enterBtn.addEventListener("click", () => {
  const transitionDuration = prefersReducedMotion ? 0.1 : 1.5;
  // Reveal navbar
  gsap.to("#nav", {
    opacity: 1,
    duration: transitionDuration,
    ease: "power2.inOut",
    onStart: () => {
      document.getElementById("nav").style.pointerEvents = "all";
    }
  });

  gsap.to("#page0", {
    opacity: 0,
    scale: prefersReducedMotion ? 1 : 1.1,
    duration: transitionDuration,
    ease: "power2.inOut",
    onComplete: () => {
      document.getElementById("page0").style.display = "none";
      cancelAnimationFrame(animationFrameId); // Free resources
      if (window._locoScroll) {
        window._locoScroll.start();
      }
    }
  });
});

// --- Original Cinematic Canvas ---
const canvas = document.querySelector("#page > canvas");
const context = canvas.getContext("2d");

let canvasCssWidth = window.innerWidth;
let canvasCssHeight = window.innerHeight;

function resizeHeroCanvas(shouldRender = true) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasCssWidth = window.innerWidth;
  canvasCssHeight = window.innerHeight;
  canvas.width = Math.round(canvasCssWidth * dpr);
  canvas.height = Math.round(canvasCssHeight * dpr);
  canvas.style.width = `${canvasCssWidth}px`;
  canvas.style.height = `${canvasCssHeight}px`;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (shouldRender) render();
}

resizeHeroCanvas(false);
window.addEventListener("resize", () => resizeHeroCanvas(true));

function files(index) {
  if (index < 0 || index >= frameCount) return "";
  return `frames/male${String(index + 1).padStart(4, "0")}.webp`;
}

const frameCount = 300;

const images = [];
const imageSeq = {
  frame: 0,
};

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = files(i);
  images.push(img);
}

if (!prefersReducedMotion) {
  gsap.to(imageSeq, {
    frame: frameCount - 1,
    snap: "frame",
    ease: `none`,
    scrollTrigger: {
      scrub: 0.15,
      trigger: `#page>canvas`,
      start: `top top`,
      end: `600% top`, // Animation ends at 600%
      scroller: `#main`,
    },
    onUpdate: render,
  });
}

images[0].onload = render;

function render() {
  scaleImage(images[imageSeq.frame], context);
}

function scaleImage(img, ctx) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const viewW = canvasCssWidth;
  const viewH = canvasCssHeight;
  let ratio;
  let drawW;
  let drawH;
  let shiftX;
  let shiftY;

  if (viewW < viewH) {
    // Portrait viewports: bottom-anchored safe-box fit keeps character + hologram unclipped
    // and opens clear headroom above the character for overlay text.
    const safeSubjectWidth = 710;
    const safeSubjectHeight = 692;
    ratio = Math.min(viewW / safeSubjectWidth, (viewH * 0.62) / safeSubjectHeight);
    drawW = img.width * ratio;
    drawH = img.height * ratio;
    shiftX = (viewW - drawW) / 2;
    shiftY = viewH - drawH;
  } else {
    // Landscape viewports: full-bleed centered cover fit
    const hRatio = viewW / img.width;
    const vRatio = viewH / img.height;
    ratio = Math.max(hRatio, vRatio);
    drawW = img.width * ratio;
    drawH = img.height * ratio;
    shiftX = (viewW - drawW) / 2;
    shiftY = (viewH - drawH) / 2;
  }

  ctx.clearRect(0, 0, viewW, viewH);
  ctx.drawImage(
    img,
    0,
    0,
    img.width,
    img.height,
    shiftX,
    shiftY,
    drawW,
    drawH
  );
}
ScrollTrigger.create({
  trigger: "#page>canvas",
  pin: true,
  pinSpacing: true, // Maintain sequence
  // markers:true,
  scroller: `#main`,
  start: `top top`,
  end: `600% top`,
});



gsap.to("#page1", {
  scrollTrigger: {
    trigger: `#page1`,
    start: `top top`,
    end: `bottom top`,
    pin: true,
    pinSpacing: true, // Maintain sequence
    scroller: `#main`
  }
})

gsap.to("#page2", {
  scrollTrigger: {
    trigger: `#page2`,
    start: `top top`,
    end: `bottom top`,
    pin: true,
    pinSpacing: true, // Maintain sequence
    scroller: `#main`
  }
})

gsap.to("#page3", {
  scrollTrigger: {
    trigger: `#page3`,
    start: `top top`,
    // end: `bottom top`,
    pin: true,
    pinSpacing: false, // Page 4 will slide OVER Page 3
    scroller: `#main`
  }
})

/* ---- Page 4: pinned on desktop (>900px), stacks naturally on smaller screens ---- */
const page4MM = gsap.matchMedia();
page4MM.add("(min-width: 901px)", () => {
  ScrollTrigger.create({
    trigger: "#page4",
    start: "top top",
    end: "bottom top",
    pin: true,
    pinSpacing: false,
    scroller: "#main",
  });
});

// --- Projects Page Cosmic Background ---
const projCanvas = document.getElementById("projectsBg");
const projCtx = projCanvas.getContext("2d");
projCanvas.width = window.innerWidth;
projCanvas.height = window.innerHeight;

let projParticles = [];
for (let i = 0; i < 150; i++) {
  projParticles.push({
    x: Math.random() * projCanvas.width,
    y: Math.random() * projCanvas.height,
    radius: Math.random() * 2,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3
  });
}

let projBgRafId = null;
let isProjBgVisible = false;

function drawProjBgFrame() {
  projCtx.fillStyle = prefersReducedMotion ? 'rgb(14, 14, 14)' : 'rgba(14, 14, 14, 0.2)';
  projCtx.fillRect(0, 0, projCanvas.width, projCanvas.height);
  projCtx.fillStyle = "rgba(163, 184, 255, 0.6)"; // Soft blue tint
  projParticles.forEach(p => {
    if (!prefersReducedMotion) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = projCanvas.width;
      if (p.x > projCanvas.width) p.x = 0;
      if (p.y < 0) p.y = projCanvas.height;
      if (p.y > projCanvas.height) p.y = 0;
    }
    projCtx.beginPath();
    projCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    projCtx.fill();
  });
}

function animateProjBg() {
  if (!isProjBgVisible || prefersReducedMotion) {
    projBgRafId = null;
    return;
  }
  drawProjBgFrame();
  projBgRafId = requestAnimationFrame(animateProjBg);
}

const page5El = document.getElementById("page5");
if (page5El && projCanvas) {
  drawProjBgFrame();
  if (!prefersReducedMotion) {
    const projObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isProjBgVisible = true;
          if (projBgRafId === null) animateProjBg();
        } else {
          isProjBgVisible = false;
          if (projBgRafId !== null) {
            cancelAnimationFrame(projBgRafId);
            projBgRafId = null;
          }
        }
      });
    }, { threshold: 0 });
    projObserver.observe(page5El);
  }
}

window.addEventListener("resize", () => {
  if (projCanvas) {
    projCanvas.width = window.innerWidth;
    projCanvas.height = window.innerHeight;
  }
});

// --- Page 4 3D Tech Stack Animation (Three.js + Cannon.js) ---
function initTechStack3D(retryCount = 0) {
  console.log(`Initializing Tech Stack 3D (Attempt ${retryCount + 1})...`);
  const container = document.getElementById("skills3DContainer");
  const canvasEl = document.getElementById("skillsCanvas");

  if (!container || !canvasEl) {
    if (retryCount < 5) setTimeout(() => initTechStack3D(retryCount + 1), 500);
    return;
  }

  // Check globals
  if (typeof THREE === 'undefined' || typeof CANNON === 'undefined') {
    console.warn("THREE or CANNON not yet available, retrying...");
    if (retryCount < 10) setTimeout(() => initTechStack3D(retryCount + 1), 500);
    return;
  }

  const width = container.clientWidth;
  const height = container.clientHeight;
  console.log(`Canvas Container Size: ${width}x${height}`);

  if (width === 0 || height === 0) {
    console.warn("Container has 0 size, retrying after layout settle...");
    if (retryCount < 5) setTimeout(() => initTechStack3D(retryCount + 1), 500);
    return;
  }

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32.5, width / height, 1, 100);
  camera.position.set(0, 0, 20);

  const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMappingExposure = 1.5;

  // Lighting replicating user's R3F setup
  scene.add(new THREE.AmbientLight(0xffffff, 1));
  const spotLight = new THREE.SpotLight(0xffffff, 2);
  spotLight.position.set(20, 20, 25);
  spotLight.angle = 0.2;
  spotLight.penumbra = 1;
  spotLight.castShadow = true;
  spotLight.shadow.mapSize.width = 512;
  spotLight.shadow.mapSize.height = 512;
  scene.add(spotLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 2);
  dirLight.position.set(0, 5, -4);
  scene.add(dirLight);

  // Physics World (Cannon.js)
  const world = new CANNON.World();
  world.gravity.set(0, 0, 0); // Zero gravity - driven by impulses

  // Kinematic Pointer Sphere (to push others away)
  const pointerShape = new CANNON.Sphere(2);
  const pointerBody = new CANNON.Body({
    mass: 0,
    type: CANNON.Body.KINEMATIC,
    shape: pointerShape,
    position: new CANNON.Vec3(100, 100, 100)
  });
  world.addBody(pointerBody);

  // Mouse & Touch Listener
  const mouse = new THREE.Vector2(10, 10);
  const updatePointerFromClient = (clientX, clientY) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  };
  container.addEventListener("mousemove", (e) => {
    updatePointerFromClient(e.clientX, e.clientY);
  });
  container.addEventListener("mouseleave", () => {
    mouse.set(10, 10);
  });
  container.addEventListener("touchstart", (e) => {
    if (e.touches.length) updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  container.addEventListener("touchmove", (e) => {
    if (e.touches.length) updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  container.addEventListener("touchend", () => {
    mouse.set(10, 10);
  }, { passive: true });
  container.addEventListener("touchcancel", () => {
    mouse.set(10, 10);
  }, { passive: true });

  // Load Textures from user's provided images
  const textureLoader = new THREE.TextureLoader();
  const imageUrls = [
    "images/react2.webp",
    "images/css.webp",
    "images/html.webp",
    "images/google cloud.webp",
    "images/python.webp",
    "images/ai.webp",
    "images/django.png",
    "images/docker.webp",
    "images/fastapi.png",
    "images/github.png",
    "images/mongo.webp",
    "images/mysql.webp",
    "images/typescript.webp",
    "images/javascript.webp",
  ];

  const materials = imageUrls.map(url => {
    const texture = textureLoader.load(url);
    return new THREE.MeshPhysicalMaterial({
      map: texture,
      emissive: 0xffffff,
      emissiveMap: texture,
      emissiveIntensity: 0.3,
      metalness: 0.5,
      roughness: 1,
      clearcoat: 0.1,
    });
  });

  const spheres = [];
  const sphereGeo = new THREE.SphereGeometry(1, 28, 28);

  // Populate 30 Spheres (matching R3F codebase)
  for (let i = 0; i < 30; i++) {
    const scale = [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)];
    const material = materials[Math.floor(Math.random() * materials.length)];

    const mesh = new THREE.Mesh(sphereGeo, material);
    mesh.scale.set(scale, scale, scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Add cylindrical ring (like user's R3F code)
    const ringGeo = new THREE.CylinderGeometry(0.15 * scale, 0.275 * scale, 1.2 * scale, 16);
    const ringMesh = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 }));
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.z = 1.2 * scale;
    mesh.add(ringMesh);
    scene.add(mesh);

    // Physics body
    const shape = new CANNON.Sphere(scale);
    const body = new CANNON.Body({
      mass: 1,
      shape: shape,
      linearDamping: 0.75, // Match user physics
      angularDamping: 0.15,
      material: new CANNON.Material({ friction: 0.2, restitution: 0.5 })
    });

    // Spawn spread
    body.position.set(
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 20 - 10,
      (Math.random() - 0.5) * 20
    );
    world.addBody(body);
    spheres.push({ mesh, body, scale });
  }

  const clock = new THREE.Clock();
  const vec = new THREE.Vector3();
  const targetPointer = new CANNON.Vec3();

  let skillsRafId = null;
  let isSkillsVisible = false;

  function animate() {
    if (!isSkillsVisible) {
      skillsRafId = null;
      return;
    }
    skillsRafId = requestAnimationFrame(animate);
    let delta = clock.getDelta();
    delta = Math.min(0.1, delta);

    // Lerp Kinematic Pointer
    // Map view bounds roughly 12 units at z=0 (based on fov and distance)
    targetPointer.set(mouse.x * 12, mouse.y * 12, 0);
    pointerBody.position.lerp(targetPointer, 0.2, pointerBody.position);

    // Step Physics
    world.step(1 / 60, delta, 3);

    // Dynamic Central Attraction Impulse
    spheres.forEach(s => {
      const p = s.body.position;
      vec.set(p.x, p.y, p.z).normalize();

      // Mirroring user's R3F impulse values exactly: (-50, -150, -50) * delta * scale
      const forceX = vec.x * -50 * delta * s.scale;
      const forceY = vec.y * -150 * delta * s.scale;
      const forceZ = vec.z * -50 * delta * s.scale;

      s.body.applyImpulse(new CANNON.Vec3(forceX, forceY, forceZ), s.body.position);

      s.mesh.position.copy(s.body.position);
      s.mesh.quaternion.copy(s.body.quaternion);
    });

    renderer.render(scene, camera);
  }

  renderer.render(scene, camera);

  if (!prefersReducedMotion) {
    const page4El = document.getElementById("page4") || container;
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isSkillsVisible = true;
          clock.getDelta();
          if (skillsRafId === null) animate();
        } else {
          isSkillsVisible = false;
          if (skillsRafId !== null) {
            cancelAnimationFrame(skillsRafId);
            skillsRafId = null;
          }
        }
      });
    }, { threshold: 0 });
    skillsObserver.observe(page4El);
  }

  window.addEventListener("resize", () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

console.log("Script.js reached reaching end of body initialization.");

// Ensure execution upon script load & init
window.addEventListener("load", () => {
  setTimeout(initTechStack3D, 200);
});

/* ---- Page 5: Pinned & 3D Transitions (auto-adapts to project count) ---- */
const projCards = gsap.utils.toArray(".projects-card-col .proj-card");
const projInfos = gsap.utils.toArray(".projects-text-wrapper .project-info");
const projScrollPct = Math.max(100, (projCards.length - 1) * 100);

ScrollTrigger.create({
  trigger: "#page5",
  start: "top top",
  end: `+=${projScrollPct}%`,
  pin: true,
  pinSpacing: true, // Allow scrolling to continue smoothly past the section once done
  scroller: "#main",
});

const tlProjects = gsap.timeline({
  scrollTrigger: {
    trigger: "#page5",
    start: "top top",
    end: `+=${projScrollPct}%`,
    scrub: 1,
    scroller: "#main"
  }
});

for (let i = 0; i < Math.min(projCards.length, projInfos.length) - 1; i++) {
  const stepLabel = `step${i + 1}`;
  tlProjects.to(projCards[i], { rotateX: 90, autoAlpha: 0, duration: 1 }, stepLabel)
    .to(projInfos[i], { x: -100, autoAlpha: 0, duration: 1 }, stepLabel)
    .to(projCards[i + 1], { rotateX: 0, autoAlpha: 1, duration: 1 }, stepLabel)
    .to(projInfos[i + 1], { x: 0, autoAlpha: 1, duration: 1 }, stepLabel);
}


// --- 3D Hover Parallax (Mouse + Passive Touch) ---
const cards = document.querySelectorAll(".proj-card");
cards.forEach(card => {
  const applyCardTilt = (clientX, clientY, maxDeg) => {
    if (card.style.opacity === "0" || card.style.visibility === "hidden") return;
    const rect = card.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Update CSS variables for the border glow
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);

    if (prefersReducedMotion) return;

    const tiltX = x - rect.width / 2;
    const tiltY = y - rect.height / 2;
    const xRot = (tiltY / rect.height) * -maxDeg;
    const yRot = (tiltX / rect.width) * maxDeg;

    gsap.to(card, {
      rotateX: xRot,
      rotateY: yRot,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const resetCardTilt = () => {
    if (prefersReducedMotion) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power2.out",
      clearProps: "rotateY" // Let ScrollTrigger reclaim rotateX cleanly
    });
  };

  card.addEventListener("mousemove", (e) => applyCardTilt(e.clientX, e.clientY, 30));
  card.addEventListener("mouseleave", resetCardTilt);
  card.addEventListener("touchstart", (e) => {
    if (e.touches.length) applyCardTilt(e.touches[0].clientX, e.touches[0].clientY, 15);
  }, { passive: true });
  card.addEventListener("touchmove", (e) => {
    if (e.touches.length) applyCardTilt(e.touches[0].clientX, e.touches[0].clientY, 15);
  }, { passive: true });
  card.addEventListener("touchend", resetCardTilt, { passive: true });
  card.addEventListener("touchcancel", resetCardTilt, { passive: true });
});

/* ---- Nav dark-mode toggle when on dark pages ---- */
ScrollTrigger.create({
  trigger: "#page4",
  start: "top 8%",
  end: "bottom 8%",
  scroller: "#main",
  onEnter: () => document.getElementById("nav").classList.add("dark-nav"),
  onLeaveBack: () => document.getElementById("nav").classList.remove("dark-nav"),
})
ScrollTrigger.create({
  trigger: "#page5",
  start: "top 8%",
  end: "bottom 8%",
  scroller: "#main",
  onEnter: () => document.getElementById("nav").classList.add("dark-nav"),
  onLeaveBack: () => document.getElementById("nav").classList.remove("dark-nav"),
  onLeave: () => document.getElementById("nav").classList.remove("dark-nav"),
})

/* ---- Helper: scroll nav buttons to sections ---- */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el && window._locoScroll) {
    window._locoScroll.scrollTo(el);
  } else {
    el && el.scrollIntoView({ behavior: "smooth" });
  }
}

/* =========================================
   PAGE 6: CERTIFICATIONS (3D CARD STACK)
   ========================================= */
function initCertCards() {
  const stage = document.getElementById('certStage');
  const dotsContainer = document.getElementById('certDots');
  if (!stage || !dotsContainer) return;

  const cards = Array.from(stage.querySelectorAll('.cert-card'));
  const dots = Array.from(dotsContainer.querySelectorAll('.cert-dot'));

  if (cards.length === 0) return;

  const len = cards.length;
  let activeIndex = 0;
  let autoPlayId;
  let isHovering = false;

  // Configuration auto-adapts to card count (currently 8 certifications)
  const maxVisible = Math.min(5, len);
  const maxOffset = Math.max(0, Math.floor(maxVisible / 2)); // 2
  const cardWidth = 360;
  const overlap = 0.55;
  const cardSpacing = Math.max(10, Math.round(cardWidth * (1 - overlap))); // ~162px
  const spreadDeg = 40;
  const stepDeg = maxOffset > 0 ? spreadDeg / maxOffset : 0;
  const depthPx = 100; // Softer depth
  const tiltXDeg = 10;
  const activeLiftPx = 20;
  const activeScale = 1.05;
  const inactiveScale = 0.95;

  function wrapIndex(n) {
    if (len <= 0) return 0;
    return ((n % len) + len) % len;
  }

  function signedOffset(i, active) {
    const raw = i - active;
    if (len <= 1) return raw;
    const alt = raw > 0 ? raw - len : raw + len;
    return Math.abs(alt) < Math.abs(raw) ? alt : raw;
  }

  function renderStack(index) {
    activeIndex = wrapIndex(index);

    // Update Dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === activeIndex);
    });

    // Update Cards
    cards.forEach((card, i) => {
      const off = signedOffset(i, activeIndex);
      const abs = Math.abs(off);
      const visible = abs <= maxOffset;

      if (!visible) {
        gsap.to(card, { autoAlpha: 0, duration: 0.3 });
        return;
      }

      const rotateZ = off * stepDeg;
      const x = off * cardSpacing;
      const y = abs * 8; // Arc down slightly less
      const z = -abs * depthPx;

      const isActive = (off === 0);
      const scale = isActive ? activeScale : inactiveScale;
      const lift = isActive ? -activeLiftPx : 0;
      const rotateX = isActive ? 0 : tiltXDeg;
      const zIndex = 100 - abs;

      card.style.zIndex = zIndex;
      card.classList.toggle('active-card', isActive);

      // We explicitly rely on GSAP's 3D engine ordering for a precise match
      gsap.to(card, {
        autoAlpha: 1,
        x: x,
        y: y + lift,
        z: z,
        rotationZ: rotateZ,
        rotationX: rotateX,
        scale: scale,
        transformOrigin: "bottom center",
        duration: prefersReducedMotion ? 0.15 : 0.8,
        ease: "power3.out",
        overwrite: "auto"
      });
    });
  }

  // Next / Prev Actions
  const next = () => renderStack(activeIndex + 1);
  const prev = () => renderStack(activeIndex - 1);

  // Click Interactivity
  cards.forEach((card, i) => {
    card.addEventListener('click', () => renderStack(i));
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => renderStack(i));
  });

  // Swipe / Drag Logic
  let startX = 0;
  let startY = 0;
  let isDragging = false;

  stage.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const travel = e.clientX - startX;

    // Threshold 80px to swipe
    if (travel > 80) prev();
    else if (travel < -80) next();
  });

  // Touch Support (passive so vertical scrolling is never blocked)
  stage.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    isDragging = true;
    isHovering = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    isHovering = false;
    if (!e.changedTouches.length) return;
    const deltaX = e.changedTouches[0].clientX - startX;
    const deltaY = e.changedTouches[0].clientY - startY;

    // Only treat mostly-horizontal drags as card swipes
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 80) prev();
      else if (deltaX < -80) next();
    }
  }, { passive: true });

  window.addEventListener('touchcancel', () => {
    isDragging = false;
    isHovering = false;
  }, { passive: true });

  // Auto Advance Timeline
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayId = setInterval(() => {
      if (!isHovering) next();
    }, 2800);
  }

  function stopAutoPlay() {
    if (autoPlayId) clearInterval(autoPlayId);
  }

  const certStackEl = document.getElementById('certStack');
  if (certStackEl) {
    certStackEl.addEventListener('mouseenter', () => isHovering = true);
    certStackEl.addEventListener('mouseleave', () => isHovering = false);
  }

  // Initial Render
  renderStack(activeIndex);
  if (!prefersReducedMotion) {
    startAutoPlay();
  }
}

// Initialize on window load to ensure layout dimensions are ready
window.addEventListener("load", () => {
  setTimeout(initCertCards, 300);
});

// Create Dark Nav trigger for #page6 
ScrollTrigger.create({
  trigger: "#page6",
  start: "top 8%",
  end: "bottom 8%",
  scroller: "#main",
  onEnter: () => document.getElementById("nav").classList.add("dark-nav"),
  onLeave: () => document.getElementById("nav").classList.remove("dark-nav"),
});

/* =========================================
   PAGE 7: EXPERIENCE (3D PLANET TIMELINE)
   ========================================= */

function initExperienceTimeline() {
  const canvas = document.getElementById("experienceCanvas");
  if (!canvas) return;

  // 1. Three.js Setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 15;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
  dirLight.position.set(-5, 5, 8);
  scene.add(dirLight);

  // 2. Create Planets
  const geometry = new THREE.SphereGeometry(3.5, 64, 64);

  // Planet 1: Present (Tech/Blue)
  const mat1 = new THREE.MeshStandardMaterial({
    color: 0x1144aa,
    roughness: 0.6,
    metalness: 0.2,
    wireframe: true // Giving the present a futuristic wireframe tech vibe
  });
  const planet1 = new THREE.Mesh(geometry, mat1);
  planet1.position.set(12, -8, -5); // Start off-screen bottom right
  scene.add(planet1);

  // Planet 2: Mid (Red/Mars)
  const mat2 = new THREE.MeshStandardMaterial({
    color: 0xaa3322,
    roughness: 0.8,
    metalness: 0.1
  });
  const planet2 = new THREE.Mesh(geometry, mat2);
  planet2.position.set(12, -8, -5);
  scene.add(planet2);

  // Planet 3: Genesis (Green/Earth-like)
  const mat3 = new THREE.MeshStandardMaterial({
    color: 0x228844,
    roughness: 0.9,
    metalness: 0.0
  });
  const planet3 = new THREE.Mesh(geometry, mat3);
  planet3.position.set(12, -8, -5);
  scene.add(planet3);

  // 3. Render Loop (Constant slow rotation, paused when off-screen)
  let expRafId = null;
  let isExpVisible = false;

  function animate() {
    if (!isExpVisible) {
      expRafId = null;
      return;
    }
    expRafId = requestAnimationFrame(animate);
    planet1.rotation.y += 0.002;
    planet1.rotation.x += 0.001;
    planet2.rotation.y += 0.002;
    planet3.rotation.y += 0.002;
    renderer.render(scene, camera);
  }

  renderer.render(scene, camera);

  if (!prefersReducedMotion) {
    const page7El = document.getElementById("page7") || canvas;
    const expObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isExpVisible = true;
          if (expRafId === null) animate();
        } else {
          isExpVisible = false;
          if (expRafId !== null) {
            cancelAnimationFrame(expRafId);
            expRafId = null;
          }
        }
      });
    }, { threshold: 0 });
    expObserver.observe(page7El);
  }

  // Resize Handler
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // 4. GSAP ScrollTrigger Sequence
  const targetX = window.innerWidth < 768 ? 0 : 4; // Center on mobile, right on desktop

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#page7",
      scroller: "#main",
      pin: true,
      pinSpacing: true, // Explicitly push subsequent content down
      scrub: 1,
      start: "top top",
      end: "+=300%", // 3 screens height of scrolling
      onUpdate: prefersReducedMotion ? () => renderer.render(scene, camera) : undefined,
    }
  });

  // Step 1: Planet 1 arrives, Step 1 Text fades in
  tl.to(planet1.position, { x: targetX, y: 0, z: 0, duration: 1, ease: "power2.out" })
    .to('.exp-step-1', { autoAlpha: 1, y: 0, duration: 1 }, "<")

    // Step 1 exits, Step 2 arrives
    .to(planet1.position, { x: -10, y: 8, duration: 1, ease: "power2.in" }, "+=1")
    .to('.exp-step-1', { autoAlpha: 0, y: -50, duration: 1 }, "<")

    .to(planet2.position, { x: targetX, y: 0, z: 0, duration: 1, ease: "power2.out" }, "<0.4")
    .to('.exp-step-2', { autoAlpha: 1, y: 0, duration: 1 }, "<")

    // Step 2 exits, Step 3 arrives
    .to(planet2.position, { x: -10, y: 8, duration: 1, ease: "power2.in" }, "+=1")
    .to('.exp-step-2', { autoAlpha: 0, y: -50, duration: 1 }, "<")

    .to(planet3.position, { x: targetX, y: 0, z: 0, duration: 1, ease: "power2.out" }, "<0.4")
    .to('.exp-step-3', { autoAlpha: 1, y: 0, duration: 1 }, "<")

    // Hold final frame briefly so user can read Step 3 before unpinning
    .to({}, { duration: 0.5 });
}



/* =========================================
   PAGE 8: CONTACT & EMAILJS
   ========================================= */

function initContactPage() {
  // 1. Initialize EmailJS (replace placeholders with real IDs from EmailJS dashboard to enable API delivery)
  const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
  const SERVICE_ID = "YOUR_SERVICE_ID";
  const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
  const CONTACT_EMAIL = "sakshattripathi@gmail.com";
  const isEmailJSConfigured = Boolean(
    window.emailjs &&
    PUBLIC_KEY && !PUBLIC_KEY.startsWith("YOUR_") &&
    SERVICE_ID && !SERVICE_ID.startsWith("YOUR_") &&
    TEMPLATE_ID && !TEMPLATE_ID.startsWith("YOUR_")
  );

  if (isEmailJSConfigured) {
    emailjs.init(PUBLIC_KEY);
  }

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const userName = (document.getElementById('user_name')?.value || "").trim();
      const userEmail = (document.getElementById('user_email')?.value || "").trim();
      const message = (document.getElementById('message')?.value || "").trim();

      if (!isEmailJSConfigured) {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${userName || "Visitor"}`);
        const body = encodeURIComponent(
          `Name: ${userName}\nEmail: ${userEmail}\n\nMessage:\n${message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        formStatus.textContent = `Opening your email client to message ${CONTACT_EMAIL}...`;
        formStatus.className = "success";
        contactForm.reset();
        setTimeout(() => {
          formStatus.textContent = "";
          formStatus.className = "";
        }, 5000);
        return;
      }

      // Change button state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'SENDING... <i class="ri-loader-4-line ri-spin"></i>';
      submitBtn.disabled = true;

      // Send form using EmailJS
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
        .then(() => {
          formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
          formStatus.className = "success";
          contactForm.reset();
        }, (error) => {
          console.error('FAILED...', error);
          formStatus.textContent = `Failed to send message. Please try again or email ${CONTACT_EMAIL} directly.`;
          formStatus.className = "error";
        })
        .finally(() => {
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;

          // Clear status after 5 seconds
          setTimeout(() => {
            formStatus.textContent = "";
            formStatus.className = "";
          }, 5000);
        });
    });
  }

  // 2. ScrollTrigger for Dark Nav on Page 8
  ScrollTrigger.create({
    trigger: "#page8",
    start: "top 8%",
    end: "bottom 0%",
    scroller: "#main",
    onEnter: () => document.getElementById("nav").classList.add("dark-nav"),
    onLeaveBack: () => document.getElementById("nav").classList.remove("dark-nav"),
  });

  // 3. GSAP Animations for Contact Content
  gsap.from(".hire-me-text", {
    scrollTrigger: {
      trigger: "#page8",
      scroller: "#main",
      start: "top 60%",
    },
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
  });

  gsap.from(".contact-right", {
    scrollTrigger: {
      trigger: "#page8",
      scroller: "#main",
      start: "top 60%",
    },
    x: 50,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power4.out"
  });
}

/* =========================================
   TOUCH SCROLL-ACTIVATED "HOVER" STATES
   ========================================= */
function initTouchScrollStates() {
  if (!isTouchDevice) return;
  const targets = document.querySelectorAll(".proj-card, .skill-category, .exp-step, .cert-card");
  if (!targets.length) return;

  const hoverObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("in-view-active", entry.isIntersecting);
    });
  }, {
    rootMargin: "-25% 0px -25% 0px",
    threshold: 0.1
  });

  targets.forEach((el) => hoverObserver.observe(el));
}

// --- Combined Initialization Sequence ---
window.addEventListener("load", () => {
  // Sequence the initializations to ensure proper DOM measurement
  setTimeout(() => {
    initExperienceTimeline();
    initContactPage();
    initTouchScrollStates();

    // Force a full refresh after dynamic components are injected
    ScrollTrigger.refresh();
    if (window._locoScroll) {
      window._locoScroll.update();
    }
    console.log("All sections initialized and ScrollTrigger refreshed.");
  }, 500);
});