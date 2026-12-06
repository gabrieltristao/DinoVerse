
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Guarda os modelos disponíveis para receber comandos dos gestos.
const gestureViewers = [];

export function createModelViewer(container, modelPath) {
  if (!container) return;

  // Cena
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#182522');

  // Câmera
  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.01,
    100000
  );

  // Renderizador
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // Controles de mouse
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  // Iluminação
  scene.add(new THREE.AmbientLight('#ffffff', 2));

  const mainLight = new THREE.DirectionalLight('#ffffff', 3);
  mainLight.position.set(5, 8, 5);
  scene.add(mainLight);

  const blueLight = new THREE.PointLight('#42c8c0', 15);
  blueLight.position.set(-4, 2, -3);
  scene.add(blueLight);

  // Grupo que permite girar o modelo inteiro.
  const modelGroup = new THREE.Group();
  scene.add(modelGroup);

  // Carregamento do modelo
  const loader = new GLTFLoader();

  loader.load(
    modelPath,

    (gltf) => {
      const model = gltf.scene;

      // Descobre o tamanho e o centro do modelo.
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      // Centraliza o modelo dentro do grupo.
      model.position.sub(center);
      modelGroup.add(model);

      // Calcula o tamanho adequado da câmera.
      const sphere = new THREE.Sphere();
      new THREE.Box3()
        .setFromObject(modelGroup)
        .getBoundingSphere(sphere);

      const radius = Math.max(sphere.radius, 0.1);

      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const distance = (radius / Math.sin(verticalFov / 2)) * 1.2;

      // Posiciona a câmera.
      const direction = new THREE.Vector3(1, 0.6, 1).normalize();

      camera.position.copy(
        direction.multiplyScalar(distance)
      );

      camera.near = Math.max(radius / 1000, 0.001);
      camera.far = radius * 100;
      camera.updateProjectionMatrix();

      // Limites de zoom.
      controls.minDistance = radius * 0.05;
      controls.maxDistance = radius * 20;

      controls.target.set(0, 0, 0);
      controls.update();

      // Registra o visualizador para receber comandos dos gestos.
      gestureViewers.push({
        container,
        modelGroup,
        camera,
        controls,
        radius
      });

      console.log('Modelo carregado:', modelPath);
      console.log('Dimensões do modelo:', size);
    },

    undefined,

    (error) => {
      console.error('Erro ao carregar modelo 3D:', modelPath, error);

      container.innerHTML =
        '<p class="model-error">Não foi possível carregar este modelo 3D.</p>';
    }
  );

  // Ajuste de tamanho.
  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

  resizeObserver.observe(container);

  // Animação.
  function animate() {
    requestAnimationFrame(animate);

    controls.update();
    renderer.render(scene, camera);
  }

  animate();
}

// Rotaciona os modelos com comandos externos.
// horizontal: movimento para os lados.
// vertical: movimento para cima e para baixo.
export function rotateGestureModels(horizontal, vertical = 0) {
  gestureViewers.forEach((viewer) => {
    if (!viewer.container.isConnected) return;

    viewer.modelGroup.rotation.y += horizontal * 2;
    viewer.modelGroup.rotation.x += vertical * 2;

    // Impede que o modelo fique completamente de cabeça para baixo.
    viewer.modelGroup.rotation.x = THREE.MathUtils.clamp(
      viewer.modelGroup.rotation.x,
      -0.7,
      0.7
    );
  });
}

// Aproxima ou afasta a câmera.
// Valor positivo aproxima; valor negativo afasta.
export function zoomGestureModels(direction) {
  gestureViewers.forEach((viewer) => {
    if (!viewer.container.isConnected) return;

    const offset = new THREE.Vector3()
      .subVectors(viewer.camera.position, viewer.controls.target);

    const factor = Math.exp(-direction * 0.15);

    const newDistance = THREE.MathUtils.clamp(
      offset.length() * factor,
      viewer.controls.minDistance,
      viewer.controls.maxDistance
    );

    offset.setLength(newDistance);

    viewer.camera.position.copy(
      viewer.controls.target.clone().add(offset)
    );

    viewer.controls.update();
  });
}
