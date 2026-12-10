"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RotateCw, Maximize2, Sun, Sparkles } from "lucide-react";
import { ProductCategory } from "@/data/racraftData";
import {
  createRoundedBoxGeometry,
  createSurfaceBumpTexture,
  createMonogramTexture,
} from "@/utils/threeHelpers";

interface Product3DViewerProps {
  category: ProductCategory;
  configId: string;
  materialHex: string;
  roughness: number;
  metalness: number;
  personalizationId: string;
  monogramText: string;
  glbUrl?: string;
}

export default function Product3DViewer({
  category,
  configId,
  materialHex,
  roughness,
  metalness,
  personalizationId,
  monogramText,
  glbUrl,
}: Product3DViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [warmLight, setWarmLight] = useState(true);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#141210");
    scene.fog = new THREE.FogExp2("#141210", 0.055);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3.4, 2.1, 4.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.95;
    controls.minDistance = 2.2;
    controls.maxDistance = 7.8;
    controls.maxPolarAngle = Math.PI / 2 + 0.06;
    controlsRef.current = controls;

    // Filmic Studio Lighting
    scene.add(new THREE.AmbientLight("#FFFDF9", 0.65));

    const keyLight = new THREE.SpotLight("#FFF5E4", 3.2, 16, Math.PI / 4, 0.45);
    keyLight.position.set(4.5, 6.5, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#E8D9C5", 0.85);
    fillLight.position.set(-4, 3, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight("#D4AF63", 1.1);
    rimLight.position.set(-3, 4, -4);
    scene.add(rimLight);

    // Pedestal Stage with Brass Accent Ring
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 2.65, 0.08, 64),
      new THREE.MeshStandardMaterial({ color: "#1C1916", roughness: 0.48, metalness: 0.22 })
    );
    floor.position.y = -0.04;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.51, 0.014, 12, 80),
      new THREE.MeshStandardMaterial({ color: "#D4AF63", metalness: 0.92, roughness: 0.24 })
    );
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = 0.002;
    scene.add(floorRing);

    const group = new THREE.Group();
    scene.add(group);

    // If a real .glb model exists at glbUrl, load and center it automatically
    let disposed = false;
    if (glbUrl) {
      fetch(glbUrl, { method: "HEAD" })
        .then((res) => {
          if (!res.ok || disposed) return;
          const loader = new GLTFLoader();
          loader.load(glbUrl, (gltf) => {
            if (disposed) return;
            group.clear();
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scaleFactor = 2.2 / maxDim;
            model.scale.setScalar(scaleFactor);
            box.setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            model.position.x -= center.x;
            model.position.z -= center.z;
            model.position.y -= box.min.y;
            model.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
              }
            });
            group.add(model);
          });
        })
        .catch(() => {
          // No .glb file yet; keep procedural 3D model fallback
        });
    }

    // Procedural Tactile Textures
    const fabricBump = createSurfaceBumpTexture("fabric");
    const woodBump = createSurfaceBumpTexture("wood");

    const isWoodOrStone = category === "dining" || metalness > 0.3;
    const primaryMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(materialHex),
      roughness,
      metalness,
      bumpMap: isWoodOrStone ? woodBump : fabricBump,
      bumpScale: isWoodOrStone ? 0.006 : 0.012,
    });

    const teakMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#5C3A28"),
      roughness: 0.45,
      metalness: 0.08,
      bumpMap: woodBump,
      bumpScale: 0.008,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D4AF63"),
      roughness: 0.22,
      metalness: 0.92,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(materialHex === "#2A2826" ? "#5A5550" : "#FFE7B8"),
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.5,
      transparent: true,
      opacity: 0.88,
      emissive: new THREE.Color(warmLight ? "#FFB347" : "#FFF6E5"),
      emissiveIntensity: category === "jhumar" ? 0.65 : 0,
    });

    const filamentMat = new THREE.MeshBasicMaterial({
      color: warmLight ? "#FFD68A" : "#FFFFFF",
    });

    if (category === "sofa") {
      const isLShape = configId === "l-shape";
      const isCurved = configId === "curved";
      const baseWidth = isLShape ? 2.65 : isCurved ? 2.4 : 2.15;

      // Sculpted Teak Plinth
      const plinth = new THREE.Mesh(
        createRoundedBoxGeometry(baseWidth, 0.11, 0.98, 0.04, 0.015),
        teakMat
      );
      plinth.position.set(0, 0.19, 0);
      plinth.castShadow = true;
      group.add(plinth);

      // Tapered Brass Legs with Wooden Collar
      const legOffsets = [
        [-baseWidth / 2 + 0.14, 0.075, 0.4],
        [baseWidth / 2 - 0.14, 0.075, 0.4],
        [-baseWidth / 2 + 0.14, 0.075, -0.4],
        [baseWidth / 2 - 0.14, 0.075, -0.4],
      ];
      legOffsets.forEach(([x, y, z]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.016, 0.15, 16), brassMat);
        leg.position.set(x, y, z);
        leg.castShadow = true;
        group.add(leg);
      });

      // Plush Beveled Seat Cushions
      const cushionCount = isLShape ? 3 : 2;
      const cWidth = (baseWidth - 0.28) / cushionCount;
      for (let i = 0; i < cushionCount; i++) {
        const seat = new THREE.Mesh(
          createRoundedBoxGeometry(cWidth - 0.015, 0.23, 0.9, 0.07, 0.035),
          primaryMat
        );
        seat.position.set(-baseWidth / 2 + 0.14 + cWidth * (i + 0.5), 0.36, 0.03);
        seat.castShadow = true;
        group.add(seat);

        // Tailored Back Cushion per seat
        const backCushion = new THREE.Mesh(
          createRoundedBoxGeometry(cWidth - 0.03, 0.44, 0.22, 0.06, 0.035),
          primaryMat
        );
        backCushion.position.set(-baseWidth / 2 + 0.14 + cWidth * (i + 0.5), 0.64, -0.28);
        backCushion.rotation.x = -0.14;
        backCushion.castShadow = true;
        group.add(backCushion);
      }

      // Outer Structural Back Frame
      const backFrame = new THREE.Mesh(
        createRoundedBoxGeometry(baseWidth - 0.1, 0.58, 0.16, 0.05, 0.025),
        primaryMat
      );
      backFrame.position.set(0, 0.56, -0.41);
      backFrame.castShadow = true;
      group.add(backFrame);

      // Sculpted Rolled/Beveled Armrests
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(
          createRoundedBoxGeometry(0.2, 0.46, 0.96, 0.08, 0.035),
          primaryMat
        );
        arm.position.set(side * (baseWidth / 2 - 0.1), 0.47, 0);
        arm.castShadow = true;
        group.add(arm);
      });

      // L-Shape Chaise Lounge Extension
      if (isLShape) {
        const chaisePlinth = new THREE.Mesh(
          createRoundedBoxGeometry(0.9, 0.11, 0.96, 0.04, 0.015),
          teakMat
        );
        chaisePlinth.position.set(baseWidth / 2 - 0.46, 0.19, 0.9);
        chaisePlinth.castShadow = true;
        group.add(chaisePlinth);

        const chaiseSeat = new THREE.Mesh(
          createRoundedBoxGeometry(0.88, 0.23, 0.94, 0.07, 0.035),
          primaryMat
        );
        chaiseSeat.position.set(baseWidth / 2 - 0.46, 0.36, 0.9);
        chaiseSeat.castShadow = true;
        group.add(chaiseSeat);
      }

      // Throw Pillows + Live Monogram / Brass Nameplate
      const showMonogram = personalizationId === "monogram-cushion";
      const showBrassPlate = personalizationId === "brass-plate";

      const pillowMat = showMonogram
        ? new THREE.MeshStandardMaterial({
            map: createMonogramTexture(monogramText, false),
            roughness: 0.8,
            bumpMap: fabricBump,
            bumpScale: 0.008,
          })
        : new THREE.MeshStandardMaterial({ color: "#F3EDE2", roughness: 0.8, bumpMap: fabricBump, bumpScale: 0.008 });

      const pillow1 = new THREE.Mesh(
        createRoundedBoxGeometry(0.36, 0.33, 0.12, 0.05, 0.028),
        pillowMat
      );
      pillow1.position.set(-baseWidth / 2 + 0.38, 0.62, -0.06);
      pillow1.rotation.set(-0.26, 0.32, 0.08);
      pillow1.castShadow = true;
      group.add(pillow1);

      const pillow2 = new THREE.Mesh(
        createRoundedBoxGeometry(0.34, 0.31, 0.12, 0.05, 0.028),
        new THREE.MeshStandardMaterial({ color: "#C49A45", roughness: 0.65, bumpMap: fabricBump, bumpScale: 0.008 })
      );
      pillow2.position.set(baseWidth / 2 - 0.38, 0.62, -0.06);
      pillow2.rotation.set(-0.26, -0.32, -0.08);
      pillow2.castShadow = true;
      group.add(pillow2);

      if (showBrassPlate) {
        const plateMat = new THREE.MeshStandardMaterial({
          map: createMonogramTexture(monogramText, true),
          roughness: 0.25,
          metalness: 0.8,
        });
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.02), plateMat);
        plate.position.set(-baseWidth / 2 + 0.1, 0.56, 0.48);
        group.add(plate);
      }
    } else if (category === "jhumar") {
      // Sculpted Ceiling Canopy
      const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.06, 40), primaryMat);
      canopy.position.set(0, 2.32, 0);
      group.add(canopy);

      const jhumarLight = new THREE.PointLight(warmLight ? "#FFB347" : "#FFF8EB", 3.4, 7);
      jhumarLight.position.set(0, 1.35, 0);
      group.add(jhumarLight);

      // Lathe Profile for Hand-Blown Bell/Teardrop Shade
      const shadePoints = [
        new THREE.Vector2(0.01, -0.18),
        new THREE.Vector2(0.11, -0.16),
        new THREE.Vector2(0.16, -0.06),
        new THREE.Vector2(0.15, 0.06),
        new THREE.Vector2(0.08, 0.16),
        new THREE.Vector2(0.04, 0.2),
      ];
      const shadeGeo = new THREE.LatheGeometry(shadePoints, 32);

      const createDropAssembly = (x: number, y: number, z: number, cableLen: number) => {
        const dropGroup = new THREE.Group();
        dropGroup.position.set(x, y, z);

        const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, cableLen, 10), primaryMat);
        wire.position.y = cableLen / 2 + 0.18;
        dropGroup.add(wire);

        const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.08, 20), primaryMat);
        brassCollar.position.y = 0.21;
        dropGroup.add(brassCollar);

        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), filamentMat);
        bulb.position.y = 0.02;
        dropGroup.add(bulb);

        const shade = new THREE.Mesh(shadeGeo, glassMat);
        shade.castShadow = true;
        dropGroup.add(shade);

        group.add(dropGroup);
      };

      const isLinear = configId === "linear-bar";
      const isFiveTier = configId === "5-tier";

      if (isLinear) {
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.25, 20), primaryMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(0, 1.65, 0);
        group.add(bar);

        [-0.75, 0.75].forEach((x) => {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.68, 12), primaryMat);
          rod.position.set(x, 1.98, 0);
          group.add(rod);
        });

        [-0.85, -0.28, 0.28, 0.85].forEach((x) => {
          createDropAssembly(x, 1.32, 0, 0.16);
        });
      } else {
        const ringRadius = isFiveTier ? 0.78 : 0.54;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, 0.026, 16, 56), primaryMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, 1.75, 0);
        group.add(ring);

        const dropCount = isFiveTier ? 6 : 3;
        for (let i = 0; i < dropCount; i++) {
          const angle = (i / dropCount) * Math.PI * 2;
          const x = Math.cos(angle) * ringRadius;
          const z = Math.sin(angle) * ringRadius;
          const yOffset = (i % 2) * 0.25;
          createDropAssembly(x, 1.38 - yOffset, z, 0.22 + yOffset);

          const topWire = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.65, 8), primaryMat);
          topWire.position.set(x * 0.55, 2.04, z * 0.55);
          topWire.rotation.z = Math.atan2(x * 0.45, 0.58) * -0.4;
          group.add(topWire);
        }

        if (isFiveTier) {
          createDropAssembly(0, 1.05, 0, 1.08);
        }
      }
    } else if (category === "dining") {
      const isRound = configId === "round-4";
      const isEight = configId === "8-seater";
      const tableLen = isEight ? 2.55 : 2.05;

      // Turned Architectural Pedestal Profile
      const pedPoints = [
        new THREE.Vector2(0.28, 0),
        new THREE.Vector2(0.24, 0.08),
        new THREE.Vector2(0.13, 0.25),
        new THREE.Vector2(0.11, 0.55),
        new THREE.Vector2(0.18, 0.72),
        new THREE.Vector2(0.22, 0.75),
      ];
      const pedGeo = new THREE.LatheGeometry(pedPoints, 32);

      if (isRound) {
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.94, 0.075, 56), primaryMat);
        top.position.set(0, 0.78, 0);
        top.castShadow = true;
        group.add(top);

        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.955, 0.015, 12, 64), brassMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(0, 0.78, 0);
        group.add(rim);

        const pedestal = new THREE.Mesh(pedGeo, teakMat);
        pedestal.castShadow = true;
        group.add(pedestal);
      } else {
        const top = new THREE.Mesh(
          createRoundedBoxGeometry(tableLen, 0.075, 1.06, 0.14, 0.02),
          primaryMat
        );
        top.position.set(0, 0.78, 0);
        top.castShadow = true;
        group.add(top);

        if (personalizationId === "brass-inlay") {
          const inlay = new THREE.Mesh(
            createRoundedBoxGeometry(tableLen - 0.18, 0.078, 0.88, 0.1, 0.015),
            brassMat
          );
          inlay.position.set(0, 0.78, 0);
          group.add(inlay);
          const innerTop = new THREE.Mesh(
            createRoundedBoxGeometry(tableLen - 0.22, 0.08, 0.84, 0.09, 0.015),
            primaryMat
          );
          innerTop.position.set(0, 0.78, 0);
          group.add(innerTop);
        }

        if (personalizationId === "edge-engrave") {
          const plaque = new THREE.Mesh(
            new THREE.BoxGeometry(0.36, 0.055, 0.02),
            new THREE.MeshStandardMaterial({
              map: createMonogramTexture(monogramText, true),
              metalness: 0.8,
              roughness: 0.25,
            })
          );
          plaque.position.set(0, 0.78, 0.53);
          group.add(plaque);
        }

        [-tableLen / 2 + 0.42, tableLen / 2 - 0.42].forEach((x) => {
          const leg = new THREE.Mesh(pedGeo, teakMat);
          leg.position.set(x, 0, 0);
          leg.castShadow = true;
          group.add(leg);

          const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 0.03, 32), brassMat);
          collar.position.set(x, 0.015, 0);
          group.add(collar);
        });
      }

      // Sculpted Dining Chairs with Upholstered Seats
      const chairPositions = isRound
        ? [
            [0, 1.12, 0],
            [0, -1.12, Math.PI],
            [1.12, 0, Math.PI / 2],
            [-1.12, 0, -Math.PI / 2],
          ]
        : [
            [-0.55, 0.72, 0],
            [0.55, 0.72, 0],
            [-0.55, -0.72, Math.PI],
            [0.55, -0.72, Math.PI],
          ];

      const chairPadMat = new THREE.MeshStandardMaterial({
        color: "#EAE3D5",
        roughness: 0.85,
        bumpMap: fabricBump,
        bumpScale: 0.008,
      });

      chairPositions.forEach(([cx, cz, rotY]) => {
        const chair = new THREE.Group();
        const seatPad = new THREE.Mesh(
          createRoundedBoxGeometry(0.42, 0.07, 0.42, 0.06, 0.02),
          chairPadMat
        );
        seatPad.position.set(0, 0.46, 0);
        const back = new THREE.Mesh(
          createRoundedBoxGeometry(0.42, 0.4, 0.06, 0.06, 0.02),
          teakMat
        );
        back.position.set(0, 0.68, 0.19);
        back.rotation.x = 0.08;
        const cLegGeo = new THREE.CylinderGeometry(0.02, 0.014, 0.45, 10);
        [
          [-0.16, -0.16],
          [0.16, -0.16],
          [-0.16, 0.16],
          [0.16, 0.16],
        ].forEach(([lx, lz]) => {
          const l = new THREE.Mesh(cLegGeo, brassMat);
          l.position.set(lx, 0.225, lz);
          chair.add(l);
        });
        chair.add(seatPad, back);
        chair.position.set(cx, 0, cz);
        chair.rotation.y = rotY;
        group.add(chair);
      });
    } else {
      // Museum-Grade Sculpted Brass Amphora + Floating Halo Ring on Travertine/Teak Plinth
      const scaleMult = configId === "foyer-tall" ? 1.3 : 1;
      const plinth = new THREE.Mesh(
        createRoundedBoxGeometry(0.78, 0.2, 0.78, 0.06, 0.02),
        teakMat
      );
      plinth.position.set(0, 0.1, 0);
      plinth.castShadow = true;
      group.add(plinth);

      const brassTrim = new THREE.Mesh(
        createRoundedBoxGeometry(0.8, 0.03, 0.8, 0.06, 0.01),
        brassMat
      );
      brassTrim.position.set(0, 0.2, 0);
      group.add(brassTrim);

      // Sculpted Lathe Amphora Vessel
      const urnPoints = [
        new THREE.Vector2(0.01, 0),
        new THREE.Vector2(0.18, 0.02),
        new THREE.Vector2(0.28, 0.22),
        new THREE.Vector2(0.32, 0.46),
        new THREE.Vector2(0.2, 0.68),
        new THREE.Vector2(0.11, 0.84),
        new THREE.Vector2(0.16, 0.94),
        new THREE.Vector2(0.13, 0.96),
      ];
      const urnGeo = new THREE.LatheGeometry(urnPoints, 48);
      const urn = new THREE.Mesh(urnGeo, primaryMat);
      urn.scale.setScalar(scaleMult);
      urn.position.set(0, 0.21, 0);
      urn.castShadow = true;
      group.add(urn);

      // Interlocking Gallery Halo Ring
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.46 * scaleMult, 0.022, 16, 64), brassMat);
      halo.position.set(0, 0.21 + 0.52 * scaleMult, 0);
      halo.rotation.set(0.35, 0.4, 0);
      halo.castShadow = true;
      group.add(halo);

      if (personalizationId === "base-plaque") {
        const plaque = new THREE.Mesh(
          new THREE.BoxGeometry(0.34, 0.09, 0.02),
          new THREE.MeshStandardMaterial({
            map: createMonogramTexture(monogramText, true),
            metalness: 0.8,
            roughness: 0.25,
          })
        );
        plaque.position.set(0, 0.1, 0.395);
        group.add(plaque);
      }
    }

    if (category === "jhumar") {
      controls.target.set(0, 1.48, 0);
      camera.position.set(2.9, 1.65, 3.2);
    } else {
      controls.target.set(0, 0.55, 0);
      camera.position.set(3.35, 2.0, 3.9);
    }
    controls.update();

    let animId = 0;
    let isVisible = true;
    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      visObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
      controls.dispose();
      renderer.dispose();
    };
  }, [category, configId, materialHex, roughness, metalness, personalizationId, monogramText, warmLight, glbUrl]);

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      if (category === "jhumar") {
        cameraRef.current.position.set(2.9, 1.65, 3.2);
        controlsRef.current.target.set(0, 1.48, 0);
      } else {
        cameraRef.current.position.set(3.35, 2.0, 3.9);
        controlsRef.current.target.set(0, 0.55, 0);
      }
      controlsRef.current.update();
    }
  };

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-[#2E2924] bg-[#141210] shadow-2xl">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Left Badge */}
      <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#0E0D0C]/80 border border-[#2E2924] text-[#F5EFE6] px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md pointer-events-none">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF63]" />
        <span>Interactive 3D • Drag to Rotate • Scroll to Zoom</span>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        {category === "jhumar" && (
          <button
            type="button"
            onClick={() => setWarmLight((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#171513]/90 hover:bg-[#24201C] text-[#F5EFE6] border border-[#2E2924] shadow-sm transition cursor-pointer"
          >
            <Sun className="w-3.5 h-3.5 text-[#D4AF63]" />
            {warmLight ? "2700K Warm" : "3500K Soft White"}
          </button>
        )}
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border shadow-sm transition cursor-pointer ${
            autoRotate
              ? "bg-[#D4AF63] text-[#0E0D0C] border-[#D4AF63]"
              : "bg-[#171513]/90 text-[#F5EFE6] border-[#2E2924]"
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
          {autoRotate ? "Auto-Spin On" : "Auto-Spin Off"}
        </button>
        <button
          type="button"
          onClick={handleResetView}
          title="Reset 3D Camera"
          className="p-2 rounded-full bg-[#171513]/90 hover:bg-[#24201C] text-[#F5EFE6] border border-[#2E2924] shadow-sm transition cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
