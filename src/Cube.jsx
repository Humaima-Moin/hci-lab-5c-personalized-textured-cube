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
    renderer.setPixelRatio(window.devicePixelRatio); // 🔥 sharper textures

    mountRef.current.appendChild(renderer.domElement);

    // 💡 Light (IMPORTANT for MeshStandardMaterial)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(2, 2, 5);
    scene.add(directionalLight);

    // 🖼️ Texture Loader
    const loader = new THREE.TextureLoader();

    // 🔥 Fix texture quality (VERY IMPORTANT)
    const loadTexture = (path) => {
      const tex = loader.load(path);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // 👉 6 textures (make sure names match EXACTLY in public folder)
    const materials = [
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image1.png") }),
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image2.png") }),
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image3.png") }),
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image4.png") }),
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image5.png") }),
      new THREE.MeshStandardMaterial({ map: loadTexture("/textures/image6.png") }),
    ];

    // 🧱 Cube geometry
    const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

    // 🎯 Cube mesh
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

    // 📱 Resize fix
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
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
