import * as THREE from "three";
import { useEffect, useRef } from "react";

const Cube = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // 🌍 Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    // 📷 Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 4;

    // 🖥️ Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // 💡 Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 5);
    scene.add(light);

    // 🖼️ Texture Loader
    const loader = new THREE.TextureLoader();

    // 👉 6 textures (one for each face)
    const materials = [
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img1.jpg") }), // right
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img2.jpg") }), // left
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img3.jpg") }), // top
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img4.jpg") }), // bottom
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img5.jpg") }), // front
      new THREE.MeshStandardMaterial({ map: loader.load("/textures/img6.jpg") }), // back
    ];

    // 🧱 Cube geometry
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

    // 🎯 Apply 6 materials
    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    // 🔄 Animation
    const animate = () => {
      requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

      renderer.render(scene, camera);
    };

    animate();

    // 📱 Resize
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
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    />
  );
};

export default Cube;