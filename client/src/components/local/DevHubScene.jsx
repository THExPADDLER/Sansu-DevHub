import { useEffect, useRef } from "react";
import * as THREE from "three";

const NODE_COUNT = 42;

const DevHubScene = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const nodeGeometry = new THREE.IcosahedronGeometry(0.07, 2);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x6ee7b7 });
    const accentMaterial = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const nodes = [];
    const positions = [];

    for (let index = 0; index < NODE_COUNT; index += 1) {
      const radius = 3.4 + Math.random() * 3.6;
      const angle = (index / NODE_COUNT) * Math.PI * 2;
      const depth = (Math.random() - 0.5) * 3.4;
      const mesh = new THREE.Mesh(nodeGeometry, index % 7 === 0 ? accentMaterial : nodeMaterial);
      mesh.position.set(
        Math.cos(angle) * radius + (Math.random() - 0.5) * 1.4,
        Math.sin(angle) * radius * 0.62 + (Math.random() - 0.5) * 1.8,
        depth
      );
      group.add(mesh);
      nodes.push(mesh);
      positions.push(mesh.position.x, mesh.position.y, mesh.position.z);
    }

    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    for (let index = 0; index < NODE_COUNT; index += 1) {
      const next = (index + 5) % NODE_COUNT;
      linePositions.push(
        positions[index * 3],
        positions[index * 3 + 1],
        positions[index * 3 + 2],
        positions[next * 3],
        positions[next * 3 + 1],
        positions[next * 3 + 2]
      );
    }
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    const networkLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(networkLines);

    const ringGeometry = new THREE.TorusGeometry(4.8, 0.012, 8, 160);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.24,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.35;
    group.add(ring);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();
      group.rotation.y = time * 0.045 + pointer.x * 0.12;
      group.rotation.x = -0.12 + pointer.y * 0.08;
      ring.rotation.z = time * 0.12;

      nodes.forEach((node, index) => {
        const pulse = Math.sin(time * 1.4 + index) * 0.09;
        node.scale.setScalar(1 + pulse);
      });

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      container.removeChild(renderer.domElement);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      accentMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65 dark:opacity-80"
    />
  );
};

export default DevHubScene;
