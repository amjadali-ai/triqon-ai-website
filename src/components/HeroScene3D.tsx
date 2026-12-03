import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { useReducedMotion } from "framer-motion";
import { useSiteContent } from "@/lib/contentLoader";
import {
  TRIQON_LOGO_RIBBONS,
  createLogoRibbonGeometry,
  createInnerTriadGeometry,
  type RibbonFamily,
} from "@/components/triqonLogoGeometry";

type PillarMode = "intelligence" | "innovation" | "impact";

interface ModeConfig {
  label: string;
  caption: string;
  explodeFactor: number;
  flowAmplitude: number;
  baseYaw: number;
  basePitch: number;
  triadZ: number;
  triadScale: number;
  haloTiltX: number;
  haloTiltY: number;
}

const MODE_CONFIG: Record<PillarMode, ModeConfig> = {
  intelligence: {
    label: "Intelligence",
    caption: "Precision alignment · Structured AI systems and dependable software",
    explodeFactor: 0,
    flowAmplitude: 0.018,
    baseYaw: 0.14,
    basePitch: -0.05,
    triadZ: -0.18,
    triadScale: 0.74,
    haloTiltX: 0.42,
    haloTiltY: -0.22,
  },
  innovation: {
    label: "Innovation",
    caption: "Layered 3D architecture · Expanding the emblem into interlocking depth",
    explodeFactor: 1,
    flowAmplitude: 0.032,
    baseYaw: 0.52,
    basePitch: -0.14,
    triadZ: 0.18,
    triadScale: 1.0,
    haloTiltX: 0.92,
    haloTiltY: 0.35,
  },
  impact: {
    label: "Impact",
    caption: "Kinetic triad wave · Adaptive automation moving across your business",
    explodeFactor: 0.28,
    flowAmplitude: 0.14,
    baseYaw: -0.18,
    basePitch: 0.06,
    triadZ: 0.04,
    triadScale: 0.9,
    haloTiltX: 0.24,
    haloTiltY: 0.58,
  },
};

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === "undefined") {
    return { supported: false, isSoftwareGl: true };
  }
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, "rgba(36, 38, 33, 0.34)");
    grad.addColorStop(0.5, "rgba(45, 72, 63, 0.14)");
    grad.addColorStop(1, "rgba(45, 72, 63, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroScene3D() {
  const { company, hero } = useSiteContent();
  const prefersReducedMotion = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<PillarMode>("intelligence");
  const modeRef = useRef<PillarMode>("intelligence");
  const reducedRef = useRef(Boolean(prefersReducedMotion));
  const requestStaticRenderRef = useRef<(() => void) | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    modeRef.current = mode;
    if (reducedRef.current) {
      requestStaticRenderRef.current?.();
    }
  }, [mode]);

  useEffect(() => {
    reducedRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setWebglReady(false);
      return;
    }

    const isMobileViewport = window.innerWidth < 768;
    const highQuality = !isSoftwareGl && !isMobileViewport;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xfaf8f3, 9.5, 22);

    const width = Math.max(container.clientWidth, 260);
    const height = Math.max(container.clientHeight, 280);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.12, isMobileViewport ? 7.6 : 6.9);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio, isMobileViewport ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = highQuality;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    // Mandatory procedural studio environment reflections on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced studio 3-point lighting with warm/cool contrast
    const hemiLight = new THREE.HemisphereLight(0xfaf8f3, 0x6d7d69, 1.18);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.9);
    keyLight.position.set(4.2, 5.2, 5.6);
    if (highQuality) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe49d84, 1.15);
    rimLight.position.set(-4.6, 2.2, -3.8);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xd9e3d6, 0.52);
    fillLight.position.set(3.0, -3.5, 3.2);
    scene.add(fillLight);

    // Elongated studio softbox reflection across curved bevels (desktop GPU only)
    if (highQuality) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff7ec, 2.4, 4.5, 2.2);
      softbox.position.set(-2.6, 3.4, 4.4);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Authentic TRIQON AI brand materials with deliberate PBR roughness/metalness contrast
    const materialsByFamily: Record<RibbonFamily, THREE.MeshPhysicalMaterial> = {
      forest: new THREE.MeshPhysicalMaterial({
        color: 0x2d483f,
        metalness: 0.34,
        roughness: 0.3,
        clearcoat: 0.52,
        clearcoatRoughness: 0.22,
      }),
      terracotta: new THREE.MeshPhysicalMaterial({
        color: 0xbd694d,
        metalness: 0.68,
        roughness: 0.22,
        clearcoat: 0.38,
        clearcoatRoughness: 0.18,
      }),
      sage: new THREE.MeshPhysicalMaterial({
        color: 0x7d8e79,
        metalness: 0.12,
        roughness: 0.6,
        clearcoat: 0.1,
        clearcoatRoughness: 0.45,
      }),
    };

    const triadApertureMat = new THREE.MeshPhysicalMaterial({
      color: 0xece6d6,
      metalness: 0.62,
      roughness: 0.26,
      clearcoat: 0.3,
      transparent: true,
      opacity: 0.92,
    });

    const haloMat = new THREE.MeshStandardMaterial({
      color: 0x6d7d69,
      metalness: 0.55,
      roughness: 0.35,
      transparent: true,
      opacity: 0.42,
    });

    // Root emblem group
    const emblemRoot = new THREE.Group();
    scene.add(emblemRoot);

    const createdGeos: THREE.BufferGeometry[] = [];

    // Build the 7 sculptural ribbons directly from the TRIQON AI logo contours
    const ribbonEntries: {
      mesh: THREE.Mesh;
      spec: (typeof TRIQON_LOGO_RIBBONS)[number];
      currentX: number;
      currentY: number;
      currentZ: number;
      currentRotX: number;
      currentRotY: number;
    }[] = [];

    for (const spec of TRIQON_LOGO_RIBBONS) {
      const geo = createLogoRibbonGeometry(spec, highQuality);
      createdGeos.push(geo);

      const mesh = new THREE.Mesh(geo, materialsByFamily[spec.family]);
      mesh.position.set(0, 0, spec.restZ);
      mesh.castShadow = highQuality;
      mesh.receiveShadow = highQuality;
      emblemRoot.add(mesh);

      ribbonEntries.push({
        mesh,
        spec,
        currentX: 0,
        currentY: 0,
        currentZ: spec.restZ,
        currentRotX: 0,
        currentRotY: 0,
      });
    }

    // Recessed architectural triad aperture echoing the logo's central negative-space triangle
    const innerTriadGeo = createInnerTriadGeometry();
    createdGeos.push(innerTriadGeo);
    const innerTriadMesh = new THREE.Mesh(innerTriadGeo, triadApertureMat);
    innerTriadMesh.position.set(0, 0, MODE_CONFIG.intelligence.triadZ);
    innerTriadMesh.scale.setScalar(MODE_CONFIG.intelligence.triadScale);
    emblemRoot.add(innerTriadMesh);

    // Subtle precision outer calibration arc echoing the emblem's circular envelope
    const haloGeo = new THREE.TorusGeometry(1.94, 0.0085, 10, 96);
    createdGeos.push(haloGeo);
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.set(
      MODE_CONFIG.intelligence.haloTiltX,
      MODE_CONFIG.intelligence.haloTiltY,
      0
    );
    emblemRoot.add(haloMesh);

    // Soft grounded contact shadow plane beneath the floating emblem
    const shadowTexture = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.2, 4.2);
    createdGeos.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.46,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.02;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction state (mutable, zero per-frame allocations)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const dragState = {
      active: false,
      startX: 0,
      startY: 0,
      moved: false,
      offsetYaw: 0,
      offsetPitch: 0,
      targetYaw: 0,
      targetPitch: 0,
    };
    let impulseStartTime = -10;
    let isVisible = true;
    let disposed = false;
    let frameId = 0;

    const clock = new THREE.Clock();

    const onPointerDown = (event: PointerEvent) => {
      if (reducedRef.current) return;
      dragState.active = true;
      dragState.moved = false;
      dragState.startX = event.clientX;
      dragState.startY = event.clientY;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reducedRef.current) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);

      if (dragState.active) {
        const dx = event.clientX - dragState.startX;
        const dy = event.clientY - dragState.startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          dragState.moved = true;
        }
        dragState.targetYaw = THREE.MathUtils.clamp(dx * 0.0085, -1.25, 1.25);
        dragState.targetPitch = THREE.MathUtils.clamp(dy * 0.006, -0.65, 0.65);
      }
    };

    const onPointerUp = () => {
      if (dragState.active && !dragState.moved && !reducedRef.current) {
        // Quick tap/click triggers a graceful harmonic ripple around all 7 ribbons
        impulseStartTime = clock.getElapsedTime();
      }
      dragState.active = false;
      dragState.targetYaw = 0;
      dragState.targetPitch = 0;
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
      dragState.active = false;
      dragState.targetYaw = 0;
      dragState.targetPitch = 0;
    };

    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    let currentExplode = MODE_CONFIG.intelligence.explodeFactor;
    let currentFlowAmp = MODE_CONFIG.intelligence.flowAmplitude;
    let currentTriadZ = MODE_CONFIG.intelligence.triadZ;
    let currentTriadScale = MODE_CONFIG.intelligence.triadScale;

    const renderFrame = (delta: number, elapsed: number, snap = false) => {
      const cfg = MODE_CONFIG[modeRef.current];
      const damp = (cur: number, target: number, lambda: number) =>
        snap ? target : THREE.MathUtils.damp(cur, target, lambda, delta);

      pointerCurrent.x = damp(pointerCurrent.x, pointerTarget.x, 4.6);
      pointerCurrent.y = damp(pointerCurrent.y, pointerTarget.y, 4.6);
      dragState.offsetYaw = damp(dragState.offsetYaw, dragState.targetYaw, 5.2);
      dragState.offsetPitch = damp(
        dragState.offsetPitch,
        dragState.targetPitch,
        5.2
      );

      // Subtle scroll response
      const scrollTilt =
        typeof window !== "undefined"
          ? Math.min(window.scrollY / 640, 1) * 0.16
          : 0;

      // Key light gently tracks cursor so highlights glide across beveled edges
      keyLight.position.x = 4.2 + pointerCurrent.x * 1.45;
      keyLight.position.y = 5.2 - pointerCurrent.y * 1.1;

      // Smooth breathing rotation that keeps the TRIQON emblem immediately recognizable
      const ambientYaw = snap
        ? 0
        : modeRef.current === "impact"
          ? Math.sin(elapsed * 0.55) * 0.42
          : Math.sin(elapsed * 0.42) * 0.22;
      const ambientPitch = snap ? 0 : Math.cos(elapsed * 0.36) * 0.065;
      const floatY = snap ? 0 : Math.sin(elapsed * 1.05) * 0.085;

      const targetYaw =
        cfg.baseYaw + ambientYaw + pointerCurrent.x * 0.38 + dragState.offsetYaw;
      const targetPitch =
        cfg.basePitch +
        ambientPitch +
        pointerCurrent.y * 0.24 +
        dragState.offsetPitch +
        scrollTilt;

      emblemRoot.rotation.y = damp(emblemRoot.rotation.y, targetYaw, 4.2);
      emblemRoot.rotation.x = damp(emblemRoot.rotation.x, targetPitch, 4.2);
      emblemRoot.rotation.z = damp(
        emblemRoot.rotation.z,
        snap ? 0 : Math.sin(elapsed * 0.32) * 0.03 - pointerCurrent.x * 0.04,
        4.0
      );
      emblemRoot.position.y = floatY;

      // Grounded contact shadow responds softly to vertical levitation
      const shadowScale = 1 - floatY * 0.35;
      shadowPlane.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = 0.46 - floatY * 0.55;

      // Interpolate transformation parameters
      currentExplode = damp(currentExplode, cfg.explodeFactor, 3.8);
      currentFlowAmp = damp(currentFlowAmp, cfg.flowAmplitude, 3.6);
      currentTriadZ = damp(currentTriadZ, cfg.triadZ, 4.0);
      currentTriadScale = damp(currentTriadScale, cfg.triadScale, 4.0);

      // Update each of the 7 official logo ribbons smoothly
      const timeSinceImpulse = elapsed - impulseStartTime;

      for (let i = 0; i < ribbonEntries.length; i += 1) {
        const entry = ribbonEntries[i];
        const { spec } = entry;

        // Sequential harmonic click/tap ripple
        let rippleZ = 0;
        if (!snap && timeSinceImpulse >= 0 && timeSinceImpulse < 2.2) {
          const localT = timeSinceImpulse - i * 0.085;
          if (localT > 0 && localT < 1.1) {
            rippleZ = Math.sin(localT * Math.PI * 2.1) * Math.exp(-localT * 3.1) * 0.28;
          }
        }

        // Organic kinetic wave along Z (subtle in Intelligence, expressive in Impact)
        const wave = snap
          ? 0
          : Math.sin(elapsed * 1.75 - spec.flowPhase) * currentFlowAmp;

        // Subtle layer-depth cursor parallax between terracotta, forest, and sage families
        const depthParallax =
          spec.family === "terracotta"
            ? 0.055
            : spec.family === "sage"
              ? 0.02
              : -0.025;

        const targetX =
          spec.explodeVec[0] * currentExplode +
          pointerCurrent.x * depthParallax;
        const targetY =
          spec.explodeVec[1] * currentExplode -
          pointerCurrent.y * depthParallax;
        const targetZ =
          spec.restZ +
          spec.explodeVec[2] * currentExplode +
          wave +
          rippleZ;

        const targetTiltX =
          (modeRef.current === "impact" ? wave * 0.45 : 0) +
          spec.explodeVec[1] * currentExplode * 0.12;
        const targetTiltY =
          (modeRef.current === "impact" ? -wave * 0.35 : 0) -
          spec.explodeVec[0] * currentExplode * 0.14;

        entry.currentX = damp(entry.currentX, targetX, 4.6);
        entry.currentY = damp(entry.currentY, targetY, 4.6);
        entry.currentZ = damp(entry.currentZ, targetZ, 4.8);
        entry.currentRotX = damp(entry.currentRotX, targetTiltX, 4.5);
        entry.currentRotY = damp(entry.currentRotY, targetTiltY, 4.5);

        entry.mesh.position.set(entry.currentX, entry.currentY, entry.currentZ);
        entry.mesh.rotation.set(entry.currentRotX, entry.currentRotY, 0);
      }

      // Inner negative-space triad aperture
      innerTriadMesh.position.z = currentTriadZ;
      innerTriadMesh.scale.setScalar(currentTriadScale);
      innerTriadMesh.rotation.z = snap
        ? 0
        : modeRef.current === "innovation"
          ? Math.sin(elapsed * 0.65) * 0.24
          : Math.sin(elapsed * 0.4) * 0.06;

      // Subtle architectural calibration halo
      haloMesh.rotation.x = damp(
        haloMesh.rotation.x,
        cfg.haloTiltX + (snap ? 0 : Math.sin(elapsed * 0.38) * 0.06),
        3.2
      );
      haloMesh.rotation.y = damp(
        haloMesh.rotation.y,
        cfg.haloTiltY + (snap ? 0 : elapsed * 0.12),
        3.2
      );

      renderer.render(scene, camera);
    };

    requestStaticRenderRef.current = () => {
      if (!disposed) {
        renderFrame(1, 0, true);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.position.z = w < 360 ? 7.6 : 6.9;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedRef.current) {
        renderFrame(1, 0, true);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== "function") {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    if (reducedRef.current) {
      renderFrame(1, 0, true);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.08);
        const elapsed = clock.getElapsedTime();

        if (isVisible && !reducedRef.current) {
          renderFrame(delta, elapsed, false);
        }

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      if (isSoftwareGl) {
        tick();
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      requestStaticRenderRef.current = null;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      createdGeos.forEach((g) => g.dispose());
      Object.values(materialsByFamily).forEach((m) => m.dispose());
      triadApertureMat.dispose();
      haloMat.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  const activeConfig = MODE_CONFIG[mode];

  return (
    <div className="relative w-full rounded-xl border border-ivory-border bg-ivory-light flex flex-col justify-between overflow-hidden shadow-[0_20px_48px_-32px_rgba(36,38,33,0.3)]">
      {/* Top quiet header bar */}
      <div className="px-5 sm:px-6 pt-5 pb-3.5 border-b border-ivory-border flex items-center justify-between gap-3">
        <span className="text-xs font-mono tracking-[0.12em] text-ink-muted">
          {hero.cardHeader}
        </span>
        <span className="text-xs font-mono text-forest font-medium shrink-0">
          {company.name}
        </span>
      </div>

      {/* Central 3D Stage — 100% unobstructed viewport */}
      <div className="relative w-full h-[300px] sm:h-[340px] lg:h-[370px] bg-gradient-to-b from-ivory-light via-ivory to-sage-tint/35">
        {webglReady ? (
          <div
            ref={mountRef}
            role="img"
            aria-label="Interactive 3D sculpture of the TRIQON AI emblem representing Intelligence, Innovation, and Impact"
            className="w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-8">
            <img
              src="/images/triqon-full-logo.png"
              alt="TRIQON AI official logo"
              width={643}
              height={588}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-48 sm:w-56 h-auto object-contain"
            />
          </div>
        )}
      </div>

      {/* Bottom Interactive Dock cleanly seated below the 3D viewport */}
      <div className="px-5 sm:px-6 py-4 border-t border-ivory-border bg-ivory-light space-y-3">
        <div
          role="tablist"
          aria-label="TRIQON AI 3D emblem mode"
          className="grid grid-cols-3 gap-1.5 p-1 rounded-lg border border-ivory-border bg-ivory"
        >
          {(["intelligence", "innovation", "impact"] as const).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(key)}
                className={`min-h-[40px] sm:min-h-[38px] px-2 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  active
                    ? "bg-forest text-ivory"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {MODE_CONFIG[key].label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <p className="text-ink-secondary leading-snug">{activeConfig.caption}</p>
          <span className="hidden sm:inline font-mono text-[11px] text-ink-muted shrink-0">
            {prefersReducedMotion ? "Static 3D" : "Drag or click emblem"}
          </span>
        </div>
      </div>
    </div>
  );
}
