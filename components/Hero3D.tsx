"use client";

import { useEffect, useRef } from "react";

// Decorative 3D "forge core" behind the hero. three.js is loaded lazily so it never blocks the first paint.
export function Hero3D() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop = () => {};
    let cancelled = false;

    void import("three").then((THREE) => {
      if (cancelled) return;
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: the page simply has no 3D decoration
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 2));
      el.appendChild(renderer.domElement);
      renderer.domElement.dataset.testid = "hero-3d";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.z = 7;

      const group = new THREE.Group();
      scene.add(group);

      const coreGeo = new THREE.IcosahedronGeometry(1.15, mobile ? 1 : 2);
      const core = new THREE.Mesh(
        coreGeo,
        new THREE.MeshStandardMaterial({ color: 0x5b4bd6, emissive: 0x3a2aa0, metalness: 0.6, roughness: 0.25, flatShading: true }),
      );
      group.add(core);

      const shellGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1));
      const shell = new THREE.LineSegments(shellGeo, new THREE.LineBasicMaterial({ color: 0x8b6cff, transparent: true, opacity: 0.55 }));
      group.add(shell);

      const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 8, 160);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x3ee6d4, transparent: true, opacity: 0.7 }));
      ring.rotation.x = 1.2;
      group.add(ring);

      const count = mobile ? 260 : 800;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 2.4 + Math.random() * 1.4;
        const t = Math.random() * Math.PI * 2;
        const p = Math.acos(2 * Math.random() - 1);
        pos.set([r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)], i * 3);
      }
      const dotsGeo = new THREE.BufferGeometry();
      dotsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const dots = new THREE.Points(dotsGeo, new THREE.PointsMaterial({ color: 0xc3b5ff, size: 0.03, transparent: true, opacity: 0.8 }));
      group.add(dots);

      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const violet = new THREE.PointLight(0x8b6cff, 40, 20);
      violet.position.set(3, 3, 4);
      const teal = new THREE.PointLight(0x3ee6d4, 30, 20);
      teal.position.set(-4, -2, 3);
      scene.add(violet, teal);

      function resize() {
        const w = el!.clientWidth;
        const h = el!.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = e.clientX / window.innerWidth - 0.5;
        mouse.y = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(el);

      let frame = 0;
      const start = performance.now();
      function tick() {
        frame = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = (performance.now() - start) / 1000;
        core.rotation.y = t * 0.25;
        core.rotation.x = t * 0.12;
        shell.rotation.y = -t * 0.12;
        ring.rotation.z = t * 0.3;
        dots.rotation.y = t * 0.04;
        group.rotation.y += (mouse.x * 0.8 - group.rotation.y) * 0.04;
        group.rotation.x += (mouse.y * 0.5 - group.rotation.x) * 0.04;
        renderer.render(scene, camera);
      }
      if (still) renderer.render(scene, camera);
      else tick();

      stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onMove);
        ro.disconnect();
        io.disconnect();
        [coreGeo, shellGeo, ringGeo, dotsGeo].forEach((g) => g.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="pointer-events-none absolute right-[-48%] top-[-70px] h-[420px] w-[420px] opacity-40 sm:top-0 sm:opacity-80 sm:right-[-6%] sm:h-[640px] sm:w-[640px] lg:right-[-14%] lg:top-4 lg:h-[720px] lg:w-[720px] [&>canvas]:h-full [&>canvas]:w-full"
    />
  );
}
