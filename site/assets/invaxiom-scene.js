import * as THREE from '/site/assets/vendor/three.module.min.js';

/* ==========================================================================
   DATA: PENTA-CORE & ECOSYSTEM ARCHITECTURAL BOUNDARIES (FACTUALLY GROUNDED)
   ========================================================================== */

const CORE_SPECS = {
  d: {
    eyebrow: 'CORE 01 / DETERMINISTIC AUTHORITY',
    title: 'D-Core',
    desc: 'Deterministic frame owner and sole positive actuation / execution authority within the governed ISO C11 runtime, operating strictly under the Constitution of Autonomy.',
    boundary: 'Boundary rule: Intelligence proposals never grant themselves permission. D-Core evaluates and authorizes strictly within defined execution limits.',
    angle: 0,
    visual: 'blades',
    caption: 'Two blades · Distinct authority boundaries (conceptual architecture visualization, not a validated production assembly).'
  },
  m: {
    eyebrow: 'CORE 02 / EVIDENCE & CRYPTOGRAPHY',
    title: 'M-Core',
    desc: 'Sentinel cryptographic engine, evidence admission through Myrna, and tamper-evident WORM-ledger custody using chained SHA-256, HMAC, and Ed25519 receipts.',
    boundary: 'Boundary rule: M-Core preserves cryptographic integrity and evidence custody. M-Core does not own positive actuation authority.',
    angle: (Math.PI * 2) / 5,
    visual: 'die',
    caption: 'Microkernel silicon & deterministic circuit concept · Cryptographic custody remains separate from execution.'
  },
  g: {
    eyebrow: 'CORE 03 / GOVERNANCE WATCHDOG',
    title: 'G-Core',
    desc: 'Governance watchdog implementing the Emmy Axiom, deadman stall protection, and forward/reverse Chaos Engine responsibilities across bounded epochs.',
    boundary: 'Boundary rule: Critical safety warnings cannot be silently dismissed. G-Core monitors and triggers fail-closed containment without owning actuation.',
    angle: (Math.PI * 4) / 5,
    visual: 'schematic',
    caption: 'System architecture schematic · Zero-shared-RAM SPSC ring-buffer boundaries and STATE_H0 clamp registers.'
  },
  p: {
    eyebrow: 'CORE 04 / BOUNDED INTELLIGENCE',
    title: 'P-Core',
    desc: 'Elastic, advisory proposal tier where AI workloads reason, analyze, and scale through fixed-size bounded conduits without acquiring sovereign authority.',
    boundary: 'Boundary rule: P-Core proposes only. Elastic workload scaling can never transfer execution or constitutional authority to advisory intelligence.',
    angle: (Math.PI * 6) / 5,
    visual: 'die',
    caption: 'Elastic advisory tier · Bounded by fixed conduits so intelligence scaling never transfers sovereign authority.'
  },
  s: {
    eyebrow: 'CORE 05 / SUPERVISORY VETO & INTERLOCK',
    title: 'Sheriff OS / Aegis',
    desc: 'Fifth member of the primary Penta-Core architecture preserving supervisory veto and Register 0x44 interlock authority. Sheriff OS also handles Amy Infinity and authorizes warrant packets.',
    boundary: 'Boundary rule: Sheriff/Aegis operates as an independent enforcement member inside the primary trust boundary—separate from proposal generation.',
    angle: (Math.PI * 8) / 5,
    visual: 'rack',
    caption: '4-Slot 3U OpenVPX SOSA/MOSA rack concept · Register 0x44 eFuse Sheriff MPU Enforcer & Emmy Clause WORM Ledger.'
  },
  tess: {
    eyebrow: 'OS EMBODIMENT / HUMAN–AI INTERFACE',
    title: 'Tess',
    desc: 'The embodiment of the INVAXIOM operating system, with her own D-Core and evolving P-Core—a distinct presence guiding humans through the governed environment.',
    boundary: 'Boundary rule: Tess is not a puppet controlled by an external kernel, nor a generic chatbot widget; she operates within the constitutional architecture.',
    angle: 0.35,
    visual: 'companions',
    caption: 'INVAXIOM Living Companions concept · Merlin (Architect/Guide) and Tess (OS Embodiment).'
  },
  amy: {
    eyebrow: 'OUT-OF-BAND CONTINUITY BLADE',
    title: 'Amy Infinity & Murphy',
    desc: 'A separate sovereign continuity and containment blade outside the primary five-core blade, housing Murphy (the Reverse Chaos Engine adversarial evaluation role).',
    boundary: 'Boundary rule: Amy Infinity is architecturally external—not a sixth core inside BRAD-CORE. Sheriff OS is Amy’s handler; M-Core retains evidence custody.',
    angle: Math.PI,
    visual: 'amy',
    caption: 'Amy Infinity Faraday Enclave · Separate out-of-band continuity module concept (not validated production hardware).'
  }
};

const THESIS_PILLARS = {
  intelligence: {
    html: '<strong>Intelligence (P-Core Advisory Tier):</strong> Separating reasoning from authority lets AI models scale, analyze, and propose complex work without ever being able to expand their own permissions or directly actuate protected systems.',
    index: 0
  },
  authority: {
    html: '<strong>Authority (D-Core Deterministic Boundary):</strong> A proposal is never permission. Positive actuation authority resides exclusively inside the deterministic D-Core runtime evaluating bounded conduits against explicit constitutional rules.',
    index: 1
  },
  enforcement: {
    html: '<strong>Enforcement (Sheriff OS / Aegis · Guardian · Amy Infinity):</strong> Independent veto, fail-closed Guardian defense, and out-of-band Amy Infinity containment enforce boundaries even if advisory intelligence fails or attempts unauthorized exports.',
    index: 2
  },
  verification: {
    html: '<strong>Verification (M-Core WORM Ledger · Three-World Isolation):</strong> Every authorization decision is recorded into tamper-evident cryptographic custody with explicit evidence tiers separating software tests from independent verification and physical hardware validation.',
    index: 3
  }
};

const AUDIENCE_LENSES = {
  investors: {
    heading: 'Category Creation Beyond Point Security',
    text: 'As AI moves from chat windows into operational workflows, securing AI becomes an architectural platform market—not a single feature. INVAXIOM enters with an implemented ISO C11 microkernel, offline verification pilots, Guardian private beta, and a staged eight-pillar commercial roadmap grounded in documented software evidence.',
    ctaLabel: 'Inspect Market & Strategy ↗',
    ctaHref: '/site/market.html'
  },
  leaders: {
    heading: 'Replace Bolted-On Guardrails with Governed Architecture',
    text: 'CTOs and security architects face a structural dilemma: prompt filters live inside the untrusted model, while legacy OS permissions grant ambient access. INVAXIOM separates advisory intelligence from deterministic execution across fixed-size conduits and verifiable local custody.',
    ctaLabel: 'Inspect Platform Architecture ↗',
    ctaHref: '/site/platform.html'
  },
  defense: {
    heading: 'Deterministic Governance & Zero-Licensing Air-Gapped Baselines',
    text: 'Defense and sovereign programs require fail-closed authority, zero cloud dependency, reproducible builds, and clear evidence boundaries. INVAXIOM maintains a shared Penta-Core C11 baseline with SOSA/MOSA digital-twin testbeds while keeping software evidence strictly distinct from physical hardware validation.',
    ctaLabel: 'Review Engineering Record ↗',
    ctaHref: '/site/engineering-record.html'
  },
  partners: {
    heading: 'Verifiable Boundaries for Regulated & Safety-Critical Institutions',
    text: 'Healthcare, critical infrastructure, robotics, and institutional teams need accountable decision trails and offline verification before live deployment. Begin with offline log-replay assessment, scoped verification pilots, and the Constitution of Autonomy learning track.',
    ctaLabel: 'Explore All 8 Applications ↗',
    ctaHref: '/site/products.html'
  },
  commercial: {
    heading: 'Immediate Local Control for Teams & Early Adopters',
    text: 'Experience the INVAXIOM safety gate in the browser Verification Lab, evaluate Guardian v1.4.2 in a 15-seat Windows MCP Engineering Team Pilot ($1,500 / 30 days), or request Windows Early Access editions (Home Shield Free, Founders Pro $29, Commercial $499).',
    ctaLabel: 'Open Commercial Access ↘',
    ctaHref: '#scene-access'
  }
};

const GATE_STATES = {
  locked: {
    badge: 'STATE_H0 · FAIL-CLOSED',
    tone: 'locked',
    readout: 'Default fail-closed state (0.00 V DC): all external AI outputs start locked at zero until explicit human or policy authorization is granted.'
  },
  allow: {
    badge: 'AUTHORIZED · LOCAL REVIEW ONLY',
    tone: 'allow',
    readout: 'Scoped local review authorized: Guardian inspects text locally for sensitive patterns and manual redaction while keeping external export channels sealed.'
  },
  deny: {
    badge: 'VETOED · EXPORT BLOCKED',
    tone: 'deny',
    readout: 'Unauthorized export attempt intercepted: Sheriff/Aegis enforcement blocks the synthetic export path and records the decision in the local audit trail.'
  }
};

const SCENE_IDS = [
  'scene-arrival',
  'scene-os',
  'scene-guardian',
  'scene-ecosystem',
  'scene-thesis',
  'scene-access'
];

/* ==========================================================================
   THREE.JS PBR 3D ARCHITECTURAL WORLD
   ========================================================================== */

class InvaxiomWorld {
  constructor(canvas) {
    this.canvas = canvas;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.scrollProgress = 0;
    this.smoothScroll = 0;
    this.pointerX = 0;
    this.pointerY = 0;
    this.smoothPointerX = 0;
    this.smoothPointerY = 0;
    this.plungeBoost = 0;
    this.activeCore = 'd';
    this.targetConstellationAngle = 0;
    this.currentConstellationAngle = 0;
    this.gateMode = 'locked';
    this.gatePulse = 0;
    this.rafId = null;
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this.initRenderer();
    this.initScene();
    this.initStudioEnvironment();
    this.initMaterials();
    this.buildArrivalOmega();
    this.buildOsChamber();
    this.buildGuardianLattice();
    this.buildPentaCoreConstellation();
    this.buildCategoryMonument();
    this.buildAtmosphericMotes();

    this.bindEvents();
    this.updateCameraFromScroll(true);
    this.renderFrame();

    if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x07080a, 0.036);

    this.camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      180
    );
    this.camera.position.set(0, 0.2, 8.8);

    // Cinematic lighting: crisp silver key light, warm gold rim accent, cold steel fill
    const ambient = new THREE.AmbientLight(0xb8c4d4, 0.42);
    this.scene.add(ambient);

    this.keyLight = new THREE.DirectionalLight(0xeef4ff, 2.5);
    this.keyLight.position.set(7, 9, 10);
    this.scene.add(this.keyLight);

    this.goldRimLight = new THREE.PointLight(0xd9ae5b, 38, 42, 1.6);
    this.goldRimLight.position.set(4.5, -2.2, 3.5);
    this.scene.add(this.goldRimLight);

    this.steelFill = new THREE.DirectionalLight(0x7aa3b8, 1.15);
    this.steelFill.position.set(-9, -4, 4);
    this.scene.add(this.steelFill);

    this.cameraLight = new THREE.PointLight(0xe5c67d, 14, 34, 1.8);
    this.scene.add(this.cameraLight);
  }

  initStudioEnvironment() {
    // Procedural studio lightroom environment for genuine brushed-metal reflections
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x080a0e);

    const panelGeo = new THREE.PlaneGeometry(18, 6);
    const topSilver = new THREE.Mesh(
      panelGeo,
      new THREE.MeshBasicMaterial({ color: 0xe4ebf5, side: THREE.DoubleSide })
    );
    topSilver.position.set(0, 10, 0);
    topSilver.rotation.x = Math.PI / 2;
    envScene.add(topSilver);

    const goldStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 3.2),
      new THREE.MeshBasicMaterial({ color: 0xe8c373, side: THREE.DoubleSide })
    );
    goldStrip.position.set(11, 1, 2);
    goldStrip.rotation.y = -Math.PI / 2;
    envScene.add(goldStrip);

    const coolStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 4),
      new THREE.MeshBasicMaterial({ color: 0x7da4ba, side: THREE.DoubleSide })
    );
    coolStrip.position.set(-11, -1, 2);
    coolStrip.rotation.y = Math.PI / 2;
    envScene.add(coolStrip);

    const backRim = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 4),
      new THREE.MeshBasicMaterial({ color: 0x9aa6b8, side: THREE.DoubleSide })
    );
    backRim.position.set(0, 4, -12);
    envScene.add(backRim);

    const envTarget = pmrem.fromScene(envScene, 0.04);
    this.scene.environment = envTarget.texture;
    pmrem.dispose();
  }

  initMaterials() {
    this.matSilver = new THREE.MeshStandardMaterial({
      color: 0xd6dde6,
      metalness: 0.94,
      roughness: 0.21
    });

    this.matDarkTitanium = new THREE.MeshStandardMaterial({
      color: 0x262c36,
      metalness: 0.88,
      roughness: 0.34
    });

    this.matGold = new THREE.MeshStandardMaterial({
      color: 0xd4ae5c,
      metalness: 0.95,
      roughness: 0.19,
      emissive: 0x3b2a0c,
      emissiveIntensity: 0.35
    });

    this.matGoldGlow = new THREE.MeshStandardMaterial({
      color: 0xe9cb85,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0xc8a253,
      emissiveIntensity: 0.85
    });

    this.matSteelIce = new THREE.MeshStandardMaterial({
      color: 0x7aa3b8,
      metalness: 0.86,
      roughness: 0.24,
      emissive: 0x1a3847,
      emissiveIntensity: 0.45
    });

    this.matWireGold = new THREE.MeshBasicMaterial({
      color: 0xc8a253,
      transparent: true,
      opacity: 0.42
    });
  }

  createOmegaShape() {
    // Architectural Greek Omega outer silhouette matching INVAXIOM shield identity
    const s = new THREE.Shape();
    const outerR = 2.05;
    const innerR = 1.48;
    const startAngle = -Math.PI * 0.31;
    const endAngle = Math.PI * 1.31;

    // Right foot outer bottom -> right foot tip
    const footY = -1.85;
    const footTopY = -1.32;
    const footOuterX = 2.15;
    const footInnerX = 0.52;

    s.moveTo(footInnerX, footY);
    s.lineTo(footOuterX, footY);
    s.lineTo(footOuterX, footTopY);
    s.lineTo(Math.cos(startAngle) * outerR, Math.sin(startAngle) * outerR);

    // Outer circular arch (counter-clockwise from right lower to left lower)
    const steps = 64;
    for (let i = 1; i <= steps; i++) {
      const a = startAngle + ((endAngle - startAngle) * i) / steps;
      s.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
    }

    // Left foot
    s.lineTo(-footOuterX, footTopY);
    s.lineTo(-footOuterX, footY);
    s.lineTo(-footInnerX, footY);
    s.lineTo(-footInnerX, footTopY + 0.12);
    s.lineTo(Math.cos(endAngle) * innerR, Math.sin(endAngle) * innerR);

    // Inner circular arch back clockwise
    for (let i = steps - 1; i >= 0; i--) {
      const a = startAngle + ((endAngle - startAngle) * i) / steps;
      s.lineTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
    }

    s.lineTo(footInnerX, footTopY + 0.12);
    s.closePath();
    return s;
  }

  createShieldShape(scale = 1) {
    const s = new THREE.Shape();
    s.moveTo(0, 1.15 * scale);
    s.quadraticCurveTo(0.42 * scale, 0.94 * scale, 0.96 * scale, 0.88 * scale);
    s.lineTo(0.92 * scale, 0.08 * scale);
    s.quadraticCurveTo(0.86 * scale, -0.78 * scale, 0, -1.24 * scale);
    s.quadraticCurveTo(-0.86 * scale, -0.78 * scale, -0.92 * scale, 0.08 * scale);
    s.lineTo(-0.96 * scale, 0.88 * scale);
    s.quadraticCurveTo(-0.42 * scale, 0.94 * scale, 0, 1.15 * scale);
    s.closePath();
    return s;
  }

  buildArrivalOmega() {
    this.omegaGroup = new THREE.Group();
    const isNarrow = window.innerWidth < 960;
    this.omegaGroup.position.set(isNarrow ? 0 : 2.5, isNarrow ? 0.5 : 0.05, 0);

    // Monumental extruded brushed-silver Omega arch
    const omegaGeo = new THREE.ExtrudeGeometry(this.createOmegaShape(), {
      depth: 0.44,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.09
    });
    omegaGeo.center();
    const omegaMesh = new THREE.Mesh(omegaGeo, this.matSilver);
    this.omegaGroup.add(omegaMesh);

    // Refined gold inner halo arc recessed inside Omega
    const goldArcGeo = new THREE.TorusGeometry(1.44, 0.045, 20, 96, Math.PI * 1.56);
    const goldArc = new THREE.Mesh(goldArcGeo, this.matGoldGlow);
    goldArc.rotation.z = -Math.PI * 0.28;
    goldArc.position.z = -0.02;
    this.omegaGroup.add(goldArc);

    // Heraldic Shield core (gold trim + brushed silver inner plate + faceted center)
    const shieldOuterGeo = new THREE.ExtrudeGeometry(this.createShieldShape(0.95), {
      depth: 0.26,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.06
    });
    shieldOuterGeo.center();
    const shieldOuter = new THREE.Mesh(shieldOuterGeo, this.matGold);
    shieldOuter.position.set(0, 0.08, -0.02);
    this.omegaGroup.add(shieldOuter);

    const shieldInnerGeo = new THREE.ExtrudeGeometry(this.createShieldShape(0.76), {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.05
    });
    shieldInnerGeo.center();
    const shieldInner = new THREE.Mesh(shieldInnerGeo, this.matSilver);
    shieldInner.position.set(0, 0.08, 0.05);
    this.omegaGroup.add(shieldInner);

    // Dark recessed heraldic inlay plate
    const shieldCoreGeo = new THREE.ExtrudeGeometry(this.createShieldShape(0.54), {
      depth: 0.38,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.03
    });
    shieldCoreGeo.center();
    const shieldCore = new THREE.Mesh(shieldCoreGeo, this.matDarkTitanium);
    shieldCore.position.set(0, 0.08, 0.07);
    this.omegaGroup.add(shieldCore);

    // Precision architectural calibration gimbal rings
    this.ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.02, 16, 128),
      this.matGold
    );
    this.ringOuter.rotation.x = Math.PI * 0.36;
    this.ringOuter.rotation.y = -0.22;
    this.omegaGroup.add(this.ringOuter);

    this.ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.014, 12, 96),
      this.matSilver
    );
    this.ringInner.rotation.x = Math.PI * 0.44;
    this.ringInner.rotation.y = 0.34;
    this.omegaGroup.add(this.ringInner);

    // Subtle volumetric gold backlight plane behind shield
    const glowTex = this.createRadialGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xd9ae5b,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(7.5, 7.5, 1);
    glowSprite.position.z = -1.4;
    this.omegaGroup.add(glowSprite);

    this.scene.add(this.omegaGroup);
  }

  buildOsChamber() {
    // Scene 2: Three-World Isolation Spatial Chamber (z = -18)
    this.osGroup = new THREE.Group();
    this.osGroup.position.set(-2.3, 0, -18);

    const layerSpecs = [
      { y: 1.65, radius: 2.35, mat: this.matSilver },
      { y: 0.0, radius: 2.85, mat: this.matGold },
      { y: -1.65, radius: 2.35, mat: this.matSteelIce }
    ];

    this.osLayers = [];
    layerSpecs.forEach((spec, idx) => {
      const layer = new THREE.Group();
      layer.position.y = spec.y;

      const octagon = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, idx === 1 ? 0.055 : 0.036, 12, 8),
        spec.mat
      );
      octagon.rotation.x = Math.PI / 2;
      layer.add(octagon);

      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(spec.radius * 0.72, spec.radius * 0.72, 0.06, 8),
        this.matDarkTitanium
      );
      layer.add(plate);

      this.osLayers.push(layer);
      this.osGroup.add(layer);
    });

    // Vertical deterministic governance spine connecting the three worlds
    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 5.4, 24),
      this.matGoldGlow
    );
    this.osGroup.add(spine);

    this.osGroup.rotation.z = 0.14;
    this.osGroup.rotation.x = 0.22;
    this.scene.add(this.osGroup);
  }

  buildGuardianLattice() {
    // Scene 3: Hexagonal Defensive Barrier Lattice (z = -36)
    this.guardianGroup = new THREE.Group();
    this.guardianGroup.position.set(2.5, 0, -36);

    this.hexTiles = [];
    const hexGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.12, 6);
    hexGeo.rotateX(Math.PI / 2);

    const coords = [
      [0, 0],
      [1.06, 0], [-1.06, 0],
      [0.53, 0.92], [-0.53, 0.92],
      [0.53, -0.92], [-0.53, -0.92],
      [1.59, 0.92], [-1.59, 0.92],
      [1.59, -0.92], [-1.59, -0.92],
      [0, 1.84], [0, -1.84]
    ];

    coords.forEach(([x, y], i) => {
      const mat = (i === 0 ? this.matGold : this.matDarkTitanium).clone();
      const tile = new THREE.Mesh(hexGeo, mat);
      tile.position.set(x, y, 0);
      tile.userData = { baseX: x, baseY: y, index: i };
      this.hexTiles.push(tile);
      this.guardianGroup.add(tile);
    });

    this.guardianPerimeter = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.04, 16, 6),
      this.matGold
    );
    this.guardianGroup.add(this.guardianPerimeter);
    this.guardianGroup.rotation.y = -0.35;
    this.scene.add(this.guardianGroup);
  }

  buildPentaCoreConstellation() {
    // Scene 4: 3D Penta-Core Architecture + Separate Out-of-Band Amy Infinity Blade (z = -54)
    this.pentaGroup = new THREE.Group();
    this.pentaGroup.position.set(0, 0.15, -54);

    // Central Constitution of Autonomy axis
    const axisCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      this.matGoldGlow
    );
    this.pentaGroup.add(axisCore);

    const primaryRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.024, 16, 96),
      this.matSilver
    );
    primaryRing.rotation.x = Math.PI / 2;
    this.pentaGroup.add(primaryRing);

    this.coreMeshes = {};
    const primaryKeys = ['d', 'm', 'g', 'p', 's'];
    primaryKeys.forEach((key, idx) => {
      const angle = (idx * Math.PI * 2) / 5;
      const x = Math.sin(angle) * 2.65;
      const z = Math.cos(angle) * 2.65;

      const nodeMat = this.matSilver.clone();
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), nodeMat);
      node.position.set(x, 0, z);
      this.pentaGroup.add(node);

      // Fixed-size bounded conduit spoke to center
      const spoke = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 2.65, 8),
        this.matWireGold
      );
      spoke.position.set(x * 0.5, 0, z * 0.5);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = Math.atan2(-z, x);
      this.pentaGroup.add(spoke);

      this.coreMeshes[key] = node;
    });

    // Separate out-of-band Amy Infinity continuity blade ring (strictly outside primary 5-core ring)
    const amyRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.15, 0.018, 12, 96),
      this.matSteelIce
    );
    amyRing.rotation.x = Math.PI / 2;
    amyRing.rotation.y = 0.16;
    this.pentaGroup.add(amyRing);

    const amyBladeMat = this.matSteelIce.clone();
    const amyBlade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.55), amyBladeMat);
    amyBlade.position.set(0, 0.55, -4.15);
    this.pentaGroup.add(amyBlade);
    this.coreMeshes.amy = amyBlade;
    this.coreMeshes.tess = axisCore;

    this.pentaGroup.rotation.x = 0.34;
    this.scene.add(this.pentaGroup);
    this.highlightCore('d');
  }

  buildCategoryMonument() {
    // Scene 5 & 6: Dedicated 3D Category Creator Thesis Sovereign Monument (z = -72 to -90)
    this.monumentGroup = new THREE.Group();
    this.monumentGroup.position.set(0, 0.1, -72);

    // Monumental outer brushed-silver astrolabe arch & inner gold meridian ring
    const archA = new THREE.Mesh(
      new THREE.TorusGeometry(4.6, 0.055, 16, 128, Math.PI * 1.4),
      this.matSilver
    );
    archA.rotation.z = -Math.PI * 0.2;
    this.monumentGroup.add(archA);

    const archB = new THREE.Mesh(
      new THREE.TorusGeometry(3.75, 0.036, 16, 128, Math.PI * 1.65),
      this.matGold
    );
    archB.rotation.z = Math.PI * 0.72;
    archB.position.z = -1.2;
    this.monumentGroup.add(archB);

    // Central Sovereign Constitutional Crown Core
    this.thesisCrown = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.92, 0),
      this.matGoldGlow
    );
    this.monumentGroup.add(this.thesisCrown);

    // 4 Interactive Architectural Separation Pillars (Intelligence / Authority / Enforcement / Verification)
    this.thesisPillarRing = new THREE.Group();
    this.thesisPillarMeshes = [];
    this.targetThesisAngle = 0;
    this.currentThesisAngle = 0;

    const pillarGeo = new THREE.BoxGeometry(0.42, 2.35, 0.42);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const mat = this.matSilver.clone();
      const pillar = new THREE.Mesh(pillarGeo, mat);
      pillar.position.set(Math.sin(a) * 2.85, 0, Math.cos(a) * 2.85);
      pillar.rotation.y = a;
      this.thesisPillarRing.add(pillar);
      this.thesisPillarMeshes.push(pillar);
    }
    this.thesisPillarRing.rotation.x = 0.24;
    this.monumentGroup.add(this.thesisPillarRing);

    // Dedicated golden chamber spotlight for Scene 5 monument
    const thesisLight = new THREE.PointLight(0xe5c67d, 36, 36, 1.5);
    thesisLight.position.set(0, 2.4, 3.2);
    this.monumentGroup.add(thesisLight);

    // Scene 6 calm sovereign horizon ring
    const horizonRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.8, 0.028, 12, 128),
      this.matGold
    );
    horizonRing.rotation.x = Math.PI / 2;
    horizonRing.position.set(0, -2.4, -16);
    this.monumentGroup.add(horizonRing);

    this.scene.add(this.monumentGroup);
    this.highlightThesisPillar(0);
  }

  highlightThesisPillar(index) {
    if (!this.thesisPillarMeshes) return;
    this.targetThesisAngle = -(index * Math.PI) / 2;
    this.thesisPillarMeshes.forEach((mesh, idx) => {
      const active = idx === index;
      mesh.material.color.setHex(active ? 0xe9cb85 : 0xc6cfd9);
      mesh.material.emissive.setHex(active ? 0xc8a253 : 0x000000);
      mesh.material.emissiveIntensity = active ? 0.9 : 0;
      mesh.scale.y = active ? 1.18 : 0.92;
    });
    if (this.reducedMotion) this.renderFrame();
  }

  buildAtmosphericMotes() {
    const count = 260;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const silverCol = new THREE.Color(0xc8d2de);
    const goldCol = new THREE.Color(0xd9ae5b);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = 6 - Math.random() * 102;
      const c = i % 3 === 0 ? goldCol : silverCol;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false
    });

    this.motes = new THREE.Points(geo, mat);
    this.scene.add(this.motes);
  }

  createRadialGlowTexture() {
    const size = 128;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(235, 198, 120, 0.95)');
    grad.addColorStop(0.35, 'rgba(200, 162, 83, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }

  highlightCore(coreId) {
    this.activeCore = coreId;
    const spec = CORE_SPECS[coreId];
    if (!spec) return;
    this.targetConstellationAngle = -spec.angle;

    Object.entries(this.coreMeshes).forEach(([key, mesh]) => {
      if (!mesh.material || !mesh.material.emissive) return;
      const isSelected = key === coreId;
      if (key === 'amy') {
        mesh.material.emissive.setHex(isSelected ? 0x5aa0c4 : 0x1a3847);
        mesh.material.emissiveIntensity = isSelected ? 1.15 : 0.4;
      } else if (key === 'tess') {
        mesh.material.emissive.setHex(0xc8a253);
        mesh.material.emissiveIntensity = isSelected ? 1.35 : 0.7;
      } else {
        mesh.material.color.setHex(isSelected ? 0xe8c982 : 0xd6dde6);
        mesh.material.emissive.setHex(isSelected ? 0xc8a253 : 0x000000);
        mesh.material.emissiveIntensity = isSelected ? 0.85 : 0;
      }
    });

    if (this.reducedMotion) this.renderFrame();
  }

  setGateMode(mode) {
    this.gateMode = mode;
    this.gatePulse = 1.0;
    const hexColor =
      mode === 'allow' ? 0x3b8a70 : mode === 'deny' ? 0x9b4444 : 0x3b2a0c;

    this.hexTiles.forEach((tile, idx) => {
      if (idx === 0) {
        tile.material.emissive.setHex(hexColor);
        tile.material.emissiveIntensity = mode === 'locked' ? 0.4 : 1.05;
      } else {
        tile.material.emissive.setHex(mode === 'deny' ? 0x4a1919 : mode === 'allow' ? 0x12332a : 0x000000);
        tile.material.emissiveIntensity = mode === 'locked' ? 0 : 0.45;
      }
    });

    if (this.reducedMotion) this.renderFrame();
  }

  triggerPlunge() {
    this.plungeBoost = 1.0;
  }

  updateCameraFromScroll(immediate = false) {
    const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    this.scrollProgress = Math.min(Math.max(window.scrollY / docH, 0), 1);
    if (immediate) {
      this.smoothScroll = this.scrollProgress;
    }
  }

  bindEvents() {
    window.addEventListener('scroll', () => {
      this.updateCameraFromScroll(false);
      if (this.reducedMotion) {
        this.smoothScroll = this.scrollProgress;
        this.renderFrame();
      }
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      this.pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      this.pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    }, { passive: true });

    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(w, h, false);

      const isNarrow = w < 960;
      this.omegaGroup.position.x = isNarrow ? 0 : 2.5;
      this.omegaGroup.position.y = isNarrow ? 0.5 : 0.05;
      if (this.reducedMotion) this.renderFrame();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopLoop();
      } else if (!this.reducedMotion) {
        this.clock.getDelta();
        this.startLoop();
      }
    });
  }

  startLoop() {
    if (this.rafId !== null) return;
    const tick = () => {
      this.rafId = requestAnimationFrame(tick);
      this.renderFrame();
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  renderFrame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.reducedMotion) {
      this.elapsed += dt;
    }

    const lerpRate = this.reducedMotion ? 1 : Math.min(1, dt * 5.5);
    this.smoothScroll += (this.scrollProgress - this.smoothScroll) * lerpRate;
    this.smoothPointerX += (this.pointerX - this.smoothPointerX) * (this.reducedMotion ? 1 : Math.min(1, dt * 4));
    this.smoothPointerY += (this.pointerY - this.smoothPointerY) * (this.reducedMotion ? 1 : Math.min(1, dt * 4));
    this.plungeBoost *= Math.max(0, 1 - dt * 3.2);
    this.gatePulse *= Math.max(0, 1 - dt * 2.4);

    // Continuous 6-scene camera path along Z = 8.8 -> -82
    const t = this.smoothScroll;
    const camZ = 8.8 - t * 90.0 - this.plungeBoost * 2.4;
    const camX = Math.sin(t * Math.PI * 2.5) * 1.15 + this.smoothPointerX * 0.55;
    const camY = 0.25 + Math.cos(t * Math.PI * 2.0) * 0.35 - this.smoothPointerY * 0.38;

    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(
      camX * 0.35 + this.smoothPointerX * 0.22,
      camY * 0.35 - this.smoothPointerY * 0.16,
      camZ - 9.5
    );
    this.cameraLight.position.set(camX + 2.5, camY + 1.5, camZ + 1.2);

    // Scene 1: Omega shield breathing rotation & orbital calibration rings
    this.omegaGroup.rotation.y = -0.18 + Math.sin(this.elapsed * 0.38) * 0.16 + this.smoothPointerX * 0.22;
    this.omegaGroup.rotation.x = 0.06 + Math.cos(this.elapsed * 0.3) * 0.06 + this.smoothPointerY * 0.14;
    this.ringOuter.rotation.z = this.elapsed * 0.14;
    this.ringInner.rotation.z = -this.elapsed * 0.19;

    // Scene 2: Three-World chamber layers
    this.osLayers.forEach((layer, idx) => {
      layer.rotation.y = this.elapsed * (idx === 1 ? -0.22 : 0.15) * (idx === 2 ? -1 : 1);
    });

    // Scene 3: Guardian hex barrier lattice reacting to gate posture
    this.guardianPerimeter.rotation.z = this.elapsed * 0.12;
    this.hexTiles.forEach((tile) => {
      const { baseX, baseY, index } = tile.userData;
      const spread = this.gateMode === 'allow' ? 1.18 : this.gateMode === 'deny' ? 0.94 : 1.0;
      const targetZ =
        this.gateMode === 'deny'
          ? (index === 0 ? 0.45 : 0.22)
          : this.gateMode === 'allow' && index === 0
            ? -0.45
            : Math.sin(this.elapsed * 0.9 + index * 0.5) * 0.06;
      tile.position.x += (baseX * spread - tile.position.x) * lerpRate;
      tile.position.y += (baseY * spread - tile.position.y) * lerpRate;
      tile.position.z += (targetZ - tile.position.z) * lerpRate;
    });

    // Scene 4: Penta-Core constellation smoothly orients to selected member
    this.currentConstellationAngle += (this.targetConstellationAngle - this.currentConstellationAngle) * lerpRate;
    this.pentaGroup.rotation.y = this.currentConstellationAngle + this.elapsed * 0.09;

    // Scene 5: Dedicated Category Creator Thesis 3D Sovereign Monument
    this.monumentGroup.rotation.z = Math.sin(this.elapsed * 0.14) * 0.04;
    if (this.thesisCrown) {
      this.thesisCrown.rotation.y = this.elapsed * 0.35;
      this.thesisCrown.rotation.x = Math.sin(this.elapsed * 0.5) * 0.2;
    }
    if (this.thesisPillarRing) {
      this.currentThesisAngle += (this.targetThesisAngle - this.currentThesisAngle) * lerpRate;
      this.thesisPillarRing.rotation.y = this.currentThesisAngle + this.elapsed * 0.06;
    }

    // Atmospheric motes slow drift
    this.motes.rotation.z = this.elapsed * 0.015;

    this.renderer.render(this.scene, this.camera);
  }
}

/* ==========================================================================
   WEBGL DETECTION & BOOTSTRAP
   ========================================================================== */

function detectWebGL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('webgl') === 'off') return false;
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

let world = null;
const renderBadge = document.getElementById('render-badge');
const canvasEl = document.getElementById('invaxiom-canvas');

if (canvasEl && detectWebGL()) {
  try {
    world = new InvaxiomWorld(canvasEl);
    document.documentElement.dataset.renderMode = 'webgl';
    if (renderBadge) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      renderBadge.textContent = reduced
        ? '3D WebGL · Reduced Motion Mode'
        : '3D WebGL · Interactive Environment';
    }
  } catch {
    document.documentElement.dataset.renderMode = 'fallback';
    if (renderBadge) renderBadge.textContent = 'Architectural 3D · Fallback Mode';
  }
} else {
  document.documentElement.dataset.renderMode = 'fallback';
  if (renderBadge) renderBadge.textContent = 'Architectural 3D · Fallback Mode';
}

/* ==========================================================================
   SCENE NAVIGATION, ENTER CTA, ARTWORK CONTROLS & INTERACTIVE INSPECTORS
   ========================================================================== */

// Header scroll polish & mobile menu drawer
const header = document.getElementById('os-header');
const mobileBtn = document.getElementById('mobile-menu-btn');
const navEl = document.getElementById('os-nav');

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

if (mobileBtn && navEl) {
  mobileBtn.addEventListener('click', () => {
    const open = navEl.classList.toggle('is-open');
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileBtn.textContent = open ? 'Close' : 'Menu';
  });
  navEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navEl.classList.remove('is-open');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.textContent = 'Menu';
    });
  });
}

// Scene 1: ENTER THE ECOSYSTEM camera plunge -> Scene 2
const enterBtn = document.getElementById('enter-ecosystem-btn');
if (enterBtn) {
  enterBtn.addEventListener('click', () => {
    if (world) world.triggerPlunge();
    const target = document.getElementById('scene-os');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

// Active Scene Observer -> updates nav, right spatial rail, Merlin 6-room backdrops, and notifies Tess
const scenes = SCENE_IDS.map((id) => document.getElementById(id)).filter(Boolean);
const railLinks = [...document.querySelectorAll('[data-rail]')];
const navSceneLinks = [...document.querySelectorAll('[data-scene-link]')];
const roomLayers = [...document.querySelectorAll('[data-room-scene]')];

function setActiveScene(sceneId) {
  railLinks.forEach((a) => {
    const active = a.dataset.rail === sceneId;
    a.classList.toggle('is-active', active);
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  navSceneLinks.forEach((a) => {
    const active = a.dataset.sceneLink === sceneId;
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  roomLayers.forEach((img) => {
    img.classList.toggle('is-active', img.dataset.roomScene === sceneId);
  });
  window.dispatchEvent(new CustomEvent('invaxiom:scene-change', { detail: { sceneId } }));
}

if ('IntersectionObserver' in window && scenes.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      let best = null;
      entries.forEach((entry) => {
        if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
          best = entry;
        }
      });
      if (best && best.target && best.target.id) {
        setActiveScene(best.target.id);
      }
    },
    { threshold: [0.22, 0.45] }
  );
  scenes.forEach((sec) => observer.observe(sec));
}

// Scene 5: Category Creator Thesis — 4-Pillar Doctrine Sync + Audience Perspective Switcher
const thesisTabs = [...document.querySelectorAll('[data-thesis-pillar]')];
const thesisDetailEl = document.getElementById('thesis-doctrine-detail');

thesisTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.thesisPillar;
    const item = THESIS_PILLARS[key];
    if (!item) return;
    thesisTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    if (thesisDetailEl) thesisDetailEl.innerHTML = item.html;
    if (world) world.highlightThesisPillar(item.index);
  });
});

const audienceTabs = [...document.querySelectorAll('[data-audience]')];
const audienceHeading = document.getElementById('audience-heading');
const audienceText = document.getElementById('audience-text');
const audienceCta = document.getElementById('audience-cta');

audienceTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.audience;
    const lens = AUDIENCE_LENSES[key];
    if (!lens) return;
    audienceTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    if (audienceHeading) audienceHeading.textContent = lens.heading;
    if (audienceText) audienceText.textContent = lens.text;
    if (audienceCta) {
      audienceCta.textContent = lens.ctaLabel;
      audienceCta.setAttribute('href', lens.ctaHref);
    }
  });
});

// Scene 2: Official OS Artwork Switcher (INVAXIOM OS / Defense OS / Digital Twin / 3U Chassis)
const osTabs = [...document.querySelectorAll('[data-os-poster]')];
const osArtworkFrame = document.getElementById('os-artwork-frame');
const osPosterMap = {
  commercial: {
    el: document.getElementById('os-poster-commercial'),
    caption: 'Official Artwork · INVAXIOM OS',
    lightboxSrc: '/site/assets/media/invaxiom-os.webp',
    lightboxCaption: 'INVAXIOM OS — Official Promotional Artwork (Gemini_Generated_Image_9bfb143e620cf6ba.jpeg)',
    landscape: false
  },
  defense: {
    el: document.getElementById('os-poster-defense'),
    caption: 'Official Artwork · INVAXIOM Defense OS',
    lightboxSrc: '/site/assets/media/invaxiom-defense.webp',
    lightboxCaption: 'INVAXIOM Defense OS — Official Promotional Artwork (Gemini_Generated_Image_8979d58e6c2be95b.jpeg)',
    landscape: false
  },
  twin: {
    el: document.getElementById('os-poster-twin'),
    caption: 'Digital Twin · BRAD-CORE OS v5.3 C11 Isolation',
    lightboxSrc: '/site/assets/media/invaxiom-digital-twin.webp',
    lightboxCaption: 'BRAD-CORE OS v5.3 C11 Digital Twin (site/assets/digital-twin.webp)',
    landscape: true
  },
  chassis: {
    el: document.getElementById('os-poster-chassis'),
    caption: 'Hardware Target Concept · 3U OpenVPX Chassis',
    lightboxSrc: '/site/assets/media/invaxiom-chassis.webp',
    lightboxCaption: 'BRAD-CORE OS 3U OpenVPX Chassis Concept (media/chassis.jpg)',
    landscape: true
  }
};
const osPosterCaption = document.getElementById('os-poster-caption');
const osZoomBtn = document.getElementById('os-zoom-btn');

osTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const mode = tab.dataset.osPoster;
    const item = osPosterMap[mode];
    if (!item) return;
    osTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    Object.entries(osPosterMap).forEach(([key, entry]) => {
      if (entry.el) entry.el.hidden = key !== mode;
    });
    if (osArtworkFrame) osArtworkFrame.classList.toggle('is-landscape', item.landscape);
    if (osPosterCaption) osPosterCaption.textContent = item.caption;
    if (osZoomBtn) {
      osZoomBtn.dataset.lightboxSrc = item.lightboxSrc;
      osZoomBtn.dataset.lightboxCaption = item.lightboxCaption;
    }
  });
});

// Scene 3: Official Guardian Artwork Switcher (Official vs Armored Concept)
const guardianTabs = [...document.querySelectorAll('[data-guardian-poster]')];
const guardianPosterMap = {
  official: {
    el: document.getElementById('guardian-poster-official'),
    caption: 'Official Artwork · INVAXIOM AI Firewall',
    lightboxSrc: '/site/assets/media/invaxiom-guardian.webp',
    lightboxCaption: 'INVAXIOM AI Firewall (Guardian) — Official Promotional Artwork (Gemini_Generated_Image_73c81a2f1fe6ec53.jpeg)'
  },
  armored: {
    el: document.getElementById('guardian-poster-armored'),
    caption: 'Concept Edition · Armored Guardian AI Firewall',
    lightboxSrc: '/site/assets/media/invaxiom-guardian-armored.webp',
    lightboxCaption: 'INVAXIOM AI Firewall — Armored Defense Concept (46c62833-9e0e-4792-87bd-0e99eee968bd.jpg)'
  }
};
const guardianPosterCaption = document.getElementById('guardian-poster-caption');
const guardianZoomBtn = document.getElementById('guardian-zoom-btn');

guardianTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const mode = tab.dataset.guardianPoster;
    const item = guardianPosterMap[mode];
    if (!item) return;
    guardianTabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    Object.entries(guardianPosterMap).forEach(([key, entry]) => {
      if (entry.el) entry.el.hidden = key !== mode;
    });
    if (guardianPosterCaption) guardianPosterCaption.textContent = item.caption;
    if (guardianZoomBtn) {
      guardianZoomBtn.dataset.lightboxSrc = item.lightboxSrc;
      guardianZoomBtn.dataset.lightboxCaption = item.lightboxCaption;
    }
  });
});

// Scene 3: Guardian Interactive Boundary Posture Console (syncs 3D Hex Lattice)
const gateButtons = [...document.querySelectorAll('[data-gate-mode]')];
const gateBadge = document.getElementById('guardian-gate-badge');
const gateReadout = document.getElementById('guardian-gate-readout');

gateButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.gateMode;
    const state = GATE_STATES[mode];
    if (!state) return;
    gateButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    if (gateBadge) {
      gateBadge.textContent = state.badge;
      gateBadge.dataset.tone = state.tone;
    }
    if (gateReadout) gateReadout.textContent = state.readout;
    if (world) world.setGateMode(mode);
  });
});

// Scene 4: Penta-Core + Tess + Amy Infinity Inspector (syncs 3D Constellation & Repo Visuals)
const coreButtons = [...document.querySelectorAll('[data-core-id]')];
const inspectorEyebrow = document.getElementById('inspector-eyebrow');
const inspectorTitle = document.getElementById('inspector-title');
const inspectorDesc = document.getElementById('inspector-desc');
const inspectorBoundary = document.getElementById('inspector-boundary');
const inspectorVisuals = [...document.querySelectorAll('[data-inspector-visual]')];
const inspectorFigcaption = document.getElementById('inspector-figcaption');

coreButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.coreId;
    const spec = CORE_SPECS[id];
    if (!spec) return;
    coreButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    if (inspectorEyebrow) inspectorEyebrow.textContent = spec.eyebrow;
    if (inspectorTitle) inspectorTitle.textContent = spec.title;
    if (inspectorDesc) inspectorDesc.textContent = spec.desc;
    if (inspectorBoundary) inspectorBoundary.textContent = spec.boundary;
    if (spec.visual) {
      inspectorVisuals.forEach((img) => {
        img.hidden = img.dataset.inspectorVisual !== spec.visual;
      });
    }
    if (inspectorFigcaption && spec.caption) {
      inspectorFigcaption.textContent = spec.caption;
    }
    if (world) world.highlightCore(id);
  });
});

// Dimensional Hover Tilt on Official Artwork Frames (disabled for reduced motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-tilt-card]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1100px) rotateY(${(px * 7).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// Full-Resolution Official Artwork Lightbox
const lightbox = document.getElementById('artwork-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
  if (lightboxImg) lightboxImg.removeAttribute('src');
}

document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = btn.dataset.lightboxSrc;
    lightboxImg.alt = btn.dataset.lightboxCaption || 'Official INVAXIOM Artwork';
    if (lightboxCaption) {
      lightboxCaption.textContent = btn.dataset.lightboxCaption || 'Official INVAXIOM Artwork';
    }
    lightbox.classList.add('is-open');
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  });
});

if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
