import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils/motion.js";

gsap.registerPlugin(ScrollTrigger);

const COMPUTER_MODEL_URL = `${import.meta.env.BASE_URL}desktop/scene.gltf`;

export default function ComputerScene() {
  const holderRef = useRef(null);
  const sectionRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    const holder = holderRef.current;
    const section = sectionRef.current;
    if (!holder || !section) return;

    const reduced = prefersReducedMotion();
    const isFileProtocol = window.location.protocol === "file:";

    let width = holder.clientWidth;
    let height = holder.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping) renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    holder.appendChild(renderer.domElement);

    // Lighting — cinematic three-point setup
    const key = new THREE.DirectionalLight(0xfff2df, 2.2);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8fb2bf, 1.8);
    rim.position.set(-5, 2, -4);
    scene.add(rim);
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(0, -2, 3);
    scene.add(fillLight);
    const ambient = new THREE.AmbientLight(0x50504e, 1.0);
    scene.add(ambient);

    // rig group — scroll rotation is applied here regardless of what's inside
    const rig = new THREE.Group();
    rig.position.y = -0.3;
    scene.add(rig);

    let disposed = false;
    let loadedRoot = null;

    const fitAndCenter = (object3d, targetSize) => {
      const box = new THREE.Box3().setFromObject(object3d);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = targetSize / maxDim;
      object3d.scale.setScalar(scale);

      const box2 = new THREE.Box3().setFromObject(object3d);
      const center2 = box2.getCenter(new THREE.Vector3());
      object3d.position.sub(center2);
    };

    const buildFallbackComputer = () => {
      // Minimal stylized placeholder, used only if the model fails to load
      const group = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0x18181a, metalness: 0.4, roughness: 0.5 });
      const screenMat = new THREE.MeshStandardMaterial({ color: 0x0d1013, emissive: 0x8fb2bf, emissiveIntensity: 0.6, roughness: 0.3 });

      const monitor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 0.12), bodyMat);
      monitor.position.set(0, 0.6, 0);
      group.add(monitor);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.6), screenMat);
      screen.position.set(0, 0.6, 0.07);
      group.add(screen);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.4, 0.5, 16), bodyMat);
      stand.position.set(0, -0.45, 0);
      group.add(stand);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.2, 1.8), bodyMat);
      tower.position.set(2.3, -0.2, -0.3);
      group.add(tower);
      return group;
    };

    if (isFileProtocol) {
      const fallback = buildFallbackComputer();
      fitAndCenter(fallback, 4.2);
      rig.add(fallback);
      loadedRoot = fallback;
      setStatus("ready");
    } else {
      const loader = new GLTFLoader();
      loader.load(
        COMPUTER_MODEL_URL,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          model.traverse((obj) => {
            if (obj.isMesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
          });
          fitAndCenter(model, 4.2);
          rig.add(model);
          loadedRoot = model;
          setStatus("ready");
        },
        undefined,
        (err) => {
          console.error("Computer model failed to load:", err);
          if (disposed) return;
          const fallback = buildFallbackComputer();
          fitAndCenter(fallback, 4.2);
          rig.add(fallback);
          loadedRoot = fallback;
          setStatus("error");
        }
      );
    }

    // subtle floor plane (kept invisible — reserved for future ground shadow use)
    const floorGeo = new THREE.PlaneGeometry(20, 20);
    const floorMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.4;
    scene.add(floor);

    // ----- Scroll-driven rotation -----
    let targetRotation = 0;
    let currentRotation = 0;
    let idleT = 0;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        targetRotation = self.progress * Math.PI * 2; // ~360deg across the section
      },
    });

    let raf;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      idleT += dt;

      currentRotation += (targetRotation - currentRotation) * (reduced ? 1 : 0.08);
      rig.rotation.y = currentRotation;

      if (!reduced) {
        rig.position.y = -0.3 + Math.sin(idleT * 0.8) * 0.05;
        rig.rotation.x = Math.sin(idleT * 0.6) * 0.02;
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      width = holder.clientWidth;
      height = holder.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      if (st) st.kill();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"].forEach((key) => {
              if (m[key]) m[key].dispose();
            });
            m.dispose();
          });
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="computer-scene" className="camera-section" ref={sectionRef}>
      <div className="camera-sticky">
        <div className="camera-canvas-holder" ref={holderRef}></div>
        <div className="camera-copy">
          <div className="eyebrow">Build · Debug · Ship</div>
          <h2>Where the interfaces get built.</h2>
          <p style={{ marginTop: 10, maxWidth: 42 + "ch", lineHeight: 1.7, color: "var(--ink-dim)" }}>
            From the codebench to the final product—this is the same thinking that carries into the work below.
          </p>
          {status === "loading" && (
            <div className="eyebrow" style={{ opacity: 0.6 }}>Loading workstation model…</div>
          )}
        </div>
        <div className="exif tl">STACK<br /><span className="val">React</span></div>
        <div className="exif tr">BUILD<br /><span className="val">Vite</span></div>
        <div className="exif bl">RENDER<br /><span className="val">Three.js</span></div>
        <div className="exif br">STATUS<br /><span className="val">In progress</span></div>
      </div>
    </section>
  );
}
