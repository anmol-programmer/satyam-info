(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = window.matchMedia("(max-width: 640px)").matches;

  const state = {
    mouseX: window.innerWidth / 2,
    mouseY: window.innerHeight / 2,
    ringX: window.innerWidth / 2,
    ringY: window.innerHeight / 2,
  };

  function hideLoader() {
    window.setTimeout(() => $("#loader")?.classList.add("hidden"), 950);
  }

  function setupNavigation() {
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    const navItems = $$(".nav-links a");

    toggle?.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        links.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
      });
    });

    const sections = navItems.map((item) => $(item.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navItems.forEach((item) => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  function setupScrollProgress() {
    const progress = $("#scrollProgress");
    window.addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? (window.scrollY / max) * 100 : 0;
      progress.style.width = `${value}%`;
    }, { passive: true });
  }

  function setupCursor() {
    if (isSmallScreen || prefersReducedMotion) return;
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    const glow = $("#mouseGlow");

    window.addEventListener("mousemove", (event) => {
      state.mouseX = event.clientX;
      state.mouseY = event.clientY;
      dot.style.left = `${state.mouseX}px`;
      dot.style.top = `${state.mouseY}px`;
      glow.style.left = `${state.mouseX}px`;
      glow.style.top = `${state.mouseY}px`;
      document.documentElement.style.setProperty("--mx", `${state.mouseX}px`);
      document.documentElement.style.setProperty("--my", `${state.mouseY}px`);
    }, { passive: true });

    function animateRing() {
      state.ringX += (state.mouseX - state.ringX) * 0.18;
      state.ringY += (state.mouseY - state.ringY) * 0.18;
      ring.style.left = `${state.ringX}px`;
      ring.style.top = `${state.ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();
  }

  function setupTyping() {
    const target = $("#typingText");
    const text = "Operating secure systems, automated workflows, and cyber-ready digital infrastructure.";
    let index = 0;
    function type() {
      target.textContent = text.slice(0, index);
      index = index >= text.length ? 0 : index + 1;
      window.setTimeout(type, index === 0 ? 1200 : 52);
    }
    type();
  }

  function setupRevealAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        const progress = entry.target.querySelector(".progress i");
        if (progress) {
          const value = entry.target.getAttribute("data-progress") || "75";
          progress.style.width = `${value}%`;
        }

        if (entry.target.classList.contains("about-panel")) {
          animateCounters();
        }
      });
    }, { threshold: 0.18 });
    $$(".reveal").forEach((element) => observer.observe(element));
  }

  function animateCounters() {
    $$("[data-count]").forEach((counter) => {
      if (counter.dataset.done) return;
      counter.dataset.done = "true";
      const end = Number(counter.dataset.count);
      let start = 0;
      const step = () => {
        start += Math.max(1, Math.ceil(end / 32));
        counter.textContent = String(Math.min(start, end));
        if (start < end) requestAnimationFrame(step);
      };
      step();
    });
  }

  function setupTilt() {
    if (window.VanillaTilt) {
      window.VanillaTilt.init($$("[data-tilt]"), {
        max: 8,
        speed: 550,
        glare: true,
        "max-glare": 0.18,
      });
      return;
    }

    if (isSmallScreen || prefersReducedMotion) return;
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function setupContributionGrid() {
    const grid = $("#contributionGrid");
    if (!grid) return;
    const cells = isSmallScreen ? 78 : 156;
    for (let i = 0; i < cells; i += 1) {
      const cell = document.createElement("span");
      const intensity = Math.floor(Math.random() * 4);
      cell.style.background = [
        "rgba(255,255,255,0.06)",
        "rgba(0,245,255,0.16)",
        "rgba(0,195,255,0.28)",
        "rgba(0,255,179,0.36)"
      ][intensity];
      cell.style.animationDelay = `${Math.random() * 2}s`;
      grid.appendChild(cell);
    }
  }

  function setupTerminal() {
    const output = $("#terminalOutput");
    const lines = [
      "$ initializing security protocols...",
      "$ monitoring network traffic...",
      "$ validating endpoint health...",
      "$ scanning service availability...",
      "$ system protection active...",
      "$ secure connection established...",
      "$ profile india command center ready."
    ];
    let lineIndex = 0;
    let charIndex = 0;

    function tick() {
      if (!output) return;
      if (lineIndex >= lines.length) {
        window.setTimeout(() => {
          output.textContent = "";
          lineIndex = 0;
          charIndex = 0;
          tick();
        }, 2200);
        return;
      }
      const current = lines[lineIndex];
      output.textContent = `${lines.slice(0, lineIndex).join("\n")}\n${current.slice(0, charIndex)}`.trim();
      charIndex += 1;
      if (charIndex > current.length) {
        lineIndex += 1;
        charIndex = 0;
        window.setTimeout(tick, 420);
      } else {
        window.setTimeout(tick, 32);
      }
    }
    tick();
  }

  function setupTestimonials() {
    const track = $("#testimonialTrack");
    const dots = $("#sliderDots");
    if (!track || !dots) return;
    const slides = $$("article", track);
    let current = 0;

    slides.forEach((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", `Show testimonial ${index + 1}`);
      button.addEventListener("click", () => show(index));
      dots.appendChild(button);
    });

    function show(index) {
      current = index;
      track.style.transform = `translateX(-${current * 100}%)`;
      $$("button", dots).forEach((button, dotIndex) => button.classList.toggle("active", dotIndex === current));
    }

    show(0);
    window.setInterval(() => show((current + 1) % slides.length), 4200);
  }

  function setupForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please complete all fields with valid details.";
        form.reportValidity();
        return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`);
      status.textContent = "Opening your email client securely...";
      window.location.href = `mailto:anmolsatyam6@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  function setupParticlesFallback() {
    if (!window.particlesJS) return;
    window.particlesJS("particles-js", {
      particles: {
        number: { value: isSmallScreen ? 24 : 58, density: { enable: true, value_area: 900 } },
        color: { value: "#00f5ff" },
        shape: { type: "circle" },
        opacity: { value: 0.34, random: true },
        size: { value: 2.2, random: true },
        line_linked: { enable: true, distance: 145, color: "#00c3ff", opacity: 0.2, width: 1 },
        move: { enable: true, speed: 1.4, direction: "none", random: true, out_mode: "out" }
      },
      interactivity: {
        detect_on: "canvas",
        events: { onhover: { enable: !isSmallScreen, mode: "grab" }, resize: true },
        modes: { grab: { distance: 150, line_linked: { opacity: 0.45 } } }
      },
      retina_detect: true
    });
  }

  function setupMatrixRain() {
    const layer = $("#matrixRain");
    if (!layer || prefersReducedMotion) return;
    const fragments = ["AUTH", "root", "0xA7", "SCAN", "PING", "SSH", "TLS", "AI", "NET", "sudo", "AES", "OPS", "1011", "SEC"];
    const amount = isSmallScreen ? 18 : 42;
    for (let i = 0; i < amount; i += 1) {
      const node = document.createElement("span");
      node.textContent = Array.from({ length: 5 + Math.floor(Math.random() * 6) }, () => fragments[Math.floor(Math.random() * fragments.length)]).join(" ");
      node.style.left = `${Math.random() * 100}%`;
      node.style.animationDuration = `${7 + Math.random() * 10}s`;
      node.style.animationDelay = `${Math.random() * -12}s`;
      node.style.opacity = String(0.24 + Math.random() * 0.56);
      layer.appendChild(node);
    }
  }

  function setupHero3D() {
    const canvas = $("#heroCanvas");
    if (!canvas) return;

    if (window.THREE) {
      setupThreeScene(canvas);
    } else {
      setupCanvasScene(canvas);
    }
  }

  function setupThreeScene(canvas) {
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02050d, 0.045);
    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.set(0, 1.1, 10.5);

    const world = new THREE.Group();
    const coreGroup = new THREE.Group();
    const orbitGroup = new THREE.Group();
    const cubeGroup = new THREE.Group();
    scene.add(world);
    world.add(coreGroup, orbitGroup, cubeGroup);

    const cyan = new THREE.Color("#00f5ff");
    const blue = new THREE.Color("#00c3ff");
    const violet = new THREE.Color("#8a5cff");
    const mint = new THREE.Color("#00ffb3");

    const ambient = new THREE.AmbientLight(0x88ccff, 0.5);
    const key = new THREE.PointLight(0x00f5ff, 2.2, 22);
    key.position.set(-3, 4, 5);
    const rim = new THREE.PointLight(0x8a5cff, 1.8, 20);
    rim.position.set(5, -1, 3);
    scene.add(ambient, key, rim);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.45, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0x071827,
        emissive: 0x00c3ff,
        emissiveIntensity: 0.55,
        metalness: 0.1,
        roughness: 0.18,
        transparent: true,
        opacity: 0.88,
        transmission: 0.18,
        clearcoat: 1
      })
    );
    coreGroup.add(core);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.68, 2),
      new THREE.MeshBasicMaterial({ color: cyan, wireframe: true, transparent: true, opacity: 0.45 })
    );
    coreGroup.add(coreWire);

    for (let i = 0; i < 7; i += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.2 + i * 0.34, 0.012 + i * 0.002, 16, 180),
        new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? violet : (i % 2 ? blue : cyan), transparent: true, opacity: 0.32 })
      );
      ring.rotation.x = Math.PI / 2 + i * 0.32;
      ring.rotation.y = i * 0.48;
      orbitGroup.add(ring);
    }

    const largeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(4.8, 42, 24),
      new THREE.MeshBasicMaterial({ color: cyan, wireframe: true, transparent: true, opacity: 0.11 })
    );
    largeSphere.position.set(3.2, 0.2, -3);
    world.add(largeSphere);

    const secondSphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 28, 18),
      new THREE.MeshBasicMaterial({ color: violet, wireframe: true, transparent: true, opacity: 0.14 })
    );
    secondSphere.position.set(-4.5, -0.8, -2.2);
    world.add(secondSphere);

    for (let i = 0; i < (isSmallScreen ? 9 : 18); i += 1) {
      const size = 0.22 + Math.random() * 0.34;
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(size, size, size),
        new THREE.MeshBasicMaterial({ color: i % 2 ? mint : cyan, wireframe: true, transparent: true, opacity: 0.42 })
      );
      cube.position.set((Math.random() - 0.5) * 13, (Math.random() - 0.5) * 7, -1 - Math.random() * 8);
      cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      cube.userData.floatSpeed = 0.4 + Math.random() * 0.9;
      cubeGroup.add(cube);
    }

    const grid = new THREE.GridHelper(28, 46, 0x00f5ff, 0x13465c);
    grid.position.y = -3.2;
    grid.position.z = -3;
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
    world.add(grid);

    const particleGeometry = new THREE.BufferGeometry();
    const count = isSmallScreen ? 380 : 980;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 22;
      positions[i + 1] = (Math.random() - 0.5) * 13;
      positions[i + 2] = (Math.random() - 0.5) * 16;
      const color = Math.random() > 0.7 ? violet : (Math.random() > 0.5 ? blue : cyan);
      colors[i] = color.r;
      colors[i + 1] = color.g;
      colors[i + 2] = color.b;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ size: 0.026, transparent: true, opacity: 0.82, vertexColors: true, blending: THREE.AdditiveBlending })
    );
    scene.add(particles);

    const streamGeometry = new THREE.BufferGeometry();
    const streamCount = isSmallScreen ? 60 : 140;
    const streamPositions = new Float32Array(streamCount * 6);
    for (let i = 0; i < streamCount * 6; i += 6) {
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 10;
      const z = -Math.random() * 12;
      streamPositions[i] = x;
      streamPositions[i + 1] = y;
      streamPositions[i + 2] = z;
      streamPositions[i + 3] = x + (Math.random() - 0.5) * 1.2;
      streamPositions[i + 4] = y + 0.8 + Math.random() * 1.4;
      streamPositions[i + 5] = z;
    }
    streamGeometry.setAttribute("position", new THREE.BufferAttribute(streamPositions, 3));
    const streams = new THREE.LineSegments(
      streamGeometry,
      new THREE.LineBasicMaterial({ color: cyan, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending })
    );
    scene.add(streams);

    function resize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener("resize", resize);

    function animate() {
      const time = performance.now() * 0.001;
      const mx = (state.mouseX / window.innerWidth - 0.5) * 0.55;
      const my = (state.mouseY / window.innerHeight - 0.5) * 0.55;
      world.rotation.y += 0.0018;
      core.rotation.y += 0.009;
      core.rotation.x += 0.004;
      coreWire.rotation.y -= 0.006;
      orbitGroup.rotation.z += 0.003;
      orbitGroup.rotation.x = Math.sin(time * 0.55) * 0.18;
      largeSphere.rotation.y -= 0.0018;
      secondSphere.rotation.x += 0.002;
      cubeGroup.children.forEach((cube, index) => {
        cube.rotation.x += 0.004 + index * 0.0001;
        cube.rotation.y += 0.006;
        cube.position.y += Math.sin(time * cube.userData.floatSpeed + index) * 0.0018;
      });
      world.position.x += (mx - world.position.x) * 0.025;
      world.position.y += (-my - world.position.y) * 0.025;
      camera.position.x += (mx * 1.2 - camera.position.x) * 0.018;
      camera.position.y += (-my * 0.75 + 1.1 - camera.position.y) * 0.018;
      camera.lookAt(0, 0, 0);
      particles.rotation.y -= 0.0009;
      particles.rotation.x += 0.0005;
      streams.rotation.y += 0.0015;
      grid.position.z = -3 + (time % 1) * 0.08;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  }

  function setupCanvasScene(canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const points = Array.from({ length: isSmallScreen ? 90 : 210 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      speed: 0.001 + Math.random() * 0.002
    }));
    const cubes = Array.from({ length: isSmallScreen ? 9 : 18 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      s: 12 + Math.random() * 22,
      r: Math.random() * Math.PI,
      speed: 0.004 + Math.random() * 0.01
    }));

    function resize() {
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    }
    window.addEventListener("resize", resize);
    resize();

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.strokeStyle = "rgba(0,245,255,0.35)";
      ctx.lineWidth = 1.2 * window.devicePixelRatio;
      const radius = Math.min(width, height) * 0.18;
      const time = performance.now() * 0.0008;
      for (let r = 0; r < 4; r += 1) {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius + r * 34, (radius + r * 34) * 0.34, time + r * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.shadowColor = "rgba(0,245,255,0.75)";
      ctx.shadowBlur = 32 * window.devicePixelRatio;
      ctx.fillStyle = "rgba(0,245,255,0.16)";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 2; a += 0.18) {
        const rr = radius * (0.76 + Math.sin(a * 5 + time * 2) * 0.04);
        const x = Math.cos(a + time) * rr;
        const y = Math.sin(a + time) * rr;
        if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(width / 2, height * 0.88);
      ctx.strokeStyle = "rgba(0,245,255,0.16)";
      ctx.lineWidth = window.devicePixelRatio;
      for (let i = -18; i <= 18; i += 1) {
        ctx.beginPath();
        ctx.moveTo(i * 70 * window.devicePixelRatio, 0);
        ctx.lineTo(i * 180 * window.devicePixelRatio, -height * 0.5);
        ctx.stroke();
      }
      for (let i = 0; i < 15; i += 1) {
        const y = -i * i * 5 * window.devicePixelRatio - (time * 40) % 60;
        ctx.beginPath();
        ctx.moveTo(-width, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      points.forEach((point) => {
        point.y += point.speed;
        if (point.y > 1) point.y = 0;
        const x = point.x * width + (state.mouseX - window.innerWidth / 2) * 0.025;
        const y = point.y * height;
        ctx.fillStyle = `rgba(0,245,255,${0.2 + point.z * 0.55})`;
        ctx.fillRect(x, y, 2, 2);
      });
      cubes.forEach((cube) => {
        cube.r += cube.speed;
        const x = cube.x * width + (state.mouseX - window.innerWidth / 2) * 0.035;
        const y = cube.y * height;
        const s = cube.s * window.devicePixelRatio * (0.5 + cube.z);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(cube.r);
        ctx.strokeStyle = "rgba(0,245,255,0.35)";
        ctx.shadowColor = "rgba(0,245,255,0.55)";
        ctx.shadowBlur = 16 * window.devicePixelRatio;
        ctx.strokeRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  function setupGsapEnhancements() {
    if (!window.gsap || prefersReducedMotion) return;
    gsap.from(".hero-copy .eyebrow, .hero h1, .hero h2, .typing-line, .hero-location, .hero-actions", {
      opacity: 0,
      y: 24,
      duration: 0.9,
      stagger: 0.09,
      delay: 0.35,
      ease: "power3.out"
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hideLoader();
    setupNavigation();
    setupScrollProgress();
    setupCursor();
    setupTyping();
    setupRevealAnimations();
    setupTilt();
    setupContributionGrid();
    setupTerminal();
    setupTestimonials();
    setupForm();
    setupParticlesFallback();
    setupMatrixRain();
    setupHero3D();
    setupGsapEnhancements();
  });
}());
