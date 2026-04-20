import * as THREE from "three";
import { useEffect, useRef } from "react";

const Cube = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // 📦 Step 1: Scene (your 3D world)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    // 📷 Step 2: Camera (what you see)
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 4;

    // 🖥️ Step 3: Renderer (draws everything)
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // 💡 Step 4: Light (so cube is visible)
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 5);
    scene.add(light);

    // 🧱 Step 5: Cube
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

    const material = new THREE.MeshStandardMaterial({
      color: 0x00aaff,
    });

    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // 🔄 Step 6: Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // 📱 Step 7: Resize support
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // 🧹 Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);

      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100vh" }} />;
};

export default Cube;