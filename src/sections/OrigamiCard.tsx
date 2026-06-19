import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

function createPaperMaterial(color: number, opacity: number = 1): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.9,
    metalness: 0.0,
    flatShading: false,
    side: THREE.DoubleSide,
    transparent: opacity < 1,
    opacity: opacity < 1 ? opacity : 1,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      'objectNormal = -objectNormal;'
    );
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      'transformed = -transformed;'
    );
  };

  return mat;
}

function createCampusSilhouette(): THREE.Group {
  const group = new THREE.Group();

  const paperMat = createPaperMaterial(0xE8E4DC);
  const treeMat = createPaperMaterial(0x6B9E7C);
  const trackMat = createPaperMaterial(0xD4A0A0);
  const sunMat = createPaperMaterial(0xF5E6A3);

  // 教学楼
  const buildingShape = new THREE.Shape();
  buildingShape.moveTo(-3, 0);
  buildingShape.lineTo(3, 0);
  buildingShape.lineTo(3, 8);
  buildingShape.lineTo(0, 10);
  buildingShape.lineTo(-3, 8);
  buildingShape.closePath();

  const buildingGeo = new THREE.ExtrudeGeometry(buildingShape, { depth: 0.2, bevelEnabled: false });
  const building = new THREE.Mesh(buildingGeo, paperMat);
  building.position.set(0, -5, 0);
  building.castShadow = true;
  building.receiveShadow = true;
  group.add(building);

  // 窗户细节
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const windowGeo = new THREE.BoxGeometry(0.8, 0.8, 0.05);
      const windowMat = createPaperMaterial(0xC8D4E0, 0.6);
      const window = new THREE.Mesh(windowGeo, windowMat);
      window.position.set(-1.2 + col * 2.4, -1.5 + row * 2.5, 0.22);
      group.add(window);
    }
  }

  // 左侧树木
  const trunkShape = new THREE.Shape();
  trunkShape.moveTo(-0.3, 0);
  trunkShape.lineTo(0.3, 0);
  trunkShape.lineTo(0.3, 2);
  trunkShape.lineTo(-0.3, 2);
  trunkShape.closePath();

  const trunkGeo = new THREE.ExtrudeGeometry(trunkShape, { depth: 0.15, bevelEnabled: false });
  const trunk = new THREE.Mesh(trunkGeo, createPaperMaterial(0x8B7355));
  trunk.position.set(-5, -5, 0);
  trunk.castShadow = true;
  group.add(trunk);

  const crownGeo = new THREE.CylinderGeometry(2.5, 1.5, 1.5, 8);
  const crown = new THREE.Mesh(crownGeo, treeMat);
  crown.position.set(-5, -1.5, 0.08);
  crown.castShadow = true;
  group.add(crown);

  // 右侧树木
  const trunk2 = trunk.clone();
  trunk2.position.set(5, -5, 0);
  group.add(trunk2);

  const crown2 = crown.clone();
  crown2.position.set(5, -1.5, 0.08);
  group.add(crown2);

  // 操场跑道
  const trackShape = new THREE.Shape();
  trackShape.absellipse(0, 0, 4, 2, 0, Math.PI * 2, false, 0);
  const holeShape = new THREE.Path();
  holeShape.absellipse(0, 0, 3, 1.5, 0, Math.PI * 2, true, 0);
  trackShape.holes.push(holeShape);

  const trackGeo = new THREE.ExtrudeGeometry(trackShape, { depth: 0.1, bevelEnabled: false });
  const track = new THREE.Mesh(trackGeo, trackMat);
  track.position.set(0, -6, -0.05);
  track.receiveShadow = true;
  group.add(track);

  // 太阳
  const sunGeo = new THREE.CircleGeometry(1.2, 32);
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.set(4, 5, 0.5);
  group.add(sun);

  // 云朵
  const cloudMat = createPaperMaterial(0xFFFFFF, 0.8);
  for (let i = 0; i < 3; i++) {
    const cloudGeo = new THREE.SphereGeometry(0.8 + i * 0.2, 8, 8);
    const cloud = new THREE.Mesh(cloudGeo, cloudMat);
    cloud.position.set(-6 + i * 5, 4 + Math.sin(i) * 1.5, 0.3);
    cloud.scale.set(1.5, 0.6, 1);
    group.add(cloud);
  }

  return group;
}

function createShadowPlane(w: number, h: number): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(w, h);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.1,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export default function OrigamiCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.OrthographicCamera;
    wrapper: THREE.Group;
    cover: THREE.Group;
    outerPage: THREE.Group;
    innerPage: THREE.Group;
    particles: THREE.Sprite[];
    animFrameId: number;
    currentTiltX: number;
    currentTiltY: number;
    targetTiltX: number;
    targetTiltY: number;
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current || sceneRef.current) return;

    const container = containerRef.current;
    const width = container.offsetWidth || 520;
    const height = container.offsetHeight || 520;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1B3A5C);

    // Camera
    const aspect = width / height;
    const camSize = 18;
    const camera = new THREE.OrthographicCamera(
      -camSize * aspect,
      camSize * aspect,
      camSize,
      -camSize,
      0.1,
      1000
    );
    camera.position.set(30, 30, 30);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Background plane to hide back faces
    const bgGeo = new THREE.PlaneGeometry(200, 200);
    const bgMat = new THREE.MeshBasicMaterial({ color: 0x1B3A5C });
    const bgPlane = new THREE.Mesh(bgGeo, bgMat);
    bgPlane.position.z = -5;
    scene.add(bgPlane);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const hemiLight = new THREE.HemisphereLight(0xF7F4EE, 0x1B3A5C, 0.3);
    scene.add(hemiLight);

    // Materials
    const coverMat = createPaperMaterial(0xFFFFFF);
    const innerPageMat = createPaperMaterial(0xF0EDE6);

    // Dimensions
    const W = 28;
    const H = 20;
    const thickness = 0.05;
    const halfW = W / 2;

    // Wrapper group
    const wrapper = new THREE.Group();
    wrapper.rotation.y = -Math.PI / 4;
    scene.add(wrapper);

    // Cover (outermost)
    const cover = new THREE.Group();
    const coverMesh = new THREE.Mesh(
      new THREE.BoxGeometry(halfW, H, thickness),
      coverMat
    );
    coverMesh.position.x = halfW / 2;
    coverMesh.castShadow = true;
    coverMesh.receiveShadow = true;
    cover.add(coverMesh);
    cover.add(createShadowPlane(halfW, H));
    wrapper.add(cover);

    // Outer page
    const outerPage = new THREE.Group();
    const outerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(halfW, H, thickness),
      innerPageMat
    );
    outerMesh.position.x = halfW / 2;
    outerMesh.castShadow = true;
    outerMesh.receiveShadow = true;
    outerPage.add(outerMesh);
    outerPage.add(createShadowPlane(halfW, H));
    wrapper.add(outerPage);

    // Inner page
    const innerPage = new THREE.Group();
    const innerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(halfW, H, thickness),
      innerPageMat
    );
    innerMesh.position.x = halfW / 2;
    innerMesh.castShadow = true;
    innerMesh.receiveShadow = true;
    innerPage.add(innerMesh);

    // Campus silhouette on inner page
    const campus = createCampusSilhouette();
    campus.scale.set(0.6, 0.6, 0.6);
    campus.position.set(halfW / 2, 0, thickness / 2 + 0.05);
    innerPage.add(campus);
    wrapper.add(innerPage);

    // Inner back page (fixed base)
    const innerBack = new THREE.Group();
    const innerBackMesh = new THREE.Mesh(
      new THREE.BoxGeometry(halfW, H, thickness),
      innerPageMat
    );
    innerBackMesh.position.x = halfW / 2;
    innerBackMesh.castShadow = true;
    innerBackMesh.receiveShadow = true;
    innerBack.add(innerBackMesh);
    innerBack.add(createShadowPlane(halfW, H));
    wrapper.add(innerBack);

    // Particles
    const particles: THREE.Sprite[] = [];
    const particleColors = [0xF5E6A3, 0xFFFFFF];
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d')!;
    ctx.beginPath();
    ctx.arc(16, 16, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    const particleTexture = new THREE.CanvasTexture(canvas);

    for (let i = 0; i < 15; i++) {
      const spriteMat = new THREE.SpriteMaterial({
        color: particleColors[i % 2],
        map: particleTexture,
        transparent: true,
        opacity: 0.4 + Math.random() * 0.4,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 12,
        2 + Math.random() * 3
      );
      sprite.scale.setScalar(0.15 + Math.random() * 0.15);
      sprite.visible = false;
      particles.push(sprite);
      wrapper.add(sprite);
    }

    // Store ref
    sceneRef.current = {
      renderer,
      scene,
      camera,
      wrapper,
      cover,
      outerPage,
      innerPage,
      particles,
      animFrameId: 0,
      currentTiltX: 0,
      currentTiltY: 0,
      targetTiltX: 0,
      targetTiltY: 0,
    };

    // Animation timeline
    const tl = gsap.timeline({ delay: 0.5 });

    // Step 1: Cover opens
    tl.to(cover.rotation, {
      y: Math.PI - 0.2,
      duration: 1.5,
      ease: 'power2.inOut',
    });

    // Step 2: Outer page unfolds
    tl.to(outerPage.rotation, {
      y: Math.PI - 0.15,
      duration: 1.5,
      ease: 'power2.inOut',
    }, '-=0.8');
    tl.to(outerPage.position, {
      x: 0.8,
      duration: 1.5,
      ease: 'power2.inOut',
    }, '<');

    // Step 3: Inner page unfolds
    tl.to(innerPage.rotation, {
      y: 0.15,
      duration: 1.5,
      ease: 'power2.inOut',
    }, '-=0.8');
    tl.to(innerPage.position, {
      x: 1.2,
      duration: 1.5,
      ease: 'power2.inOut',
    }, '<');

    // Show particles
    tl.addLabel('diorama', '-=0.5');
    tl.call(() => {
      particles.forEach((p, i) => {
        p.visible = true;
        gsap.to(p.position, {
          y: p.position.y + (Math.random() - 0.5) * 0.6,
          duration: 2 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.1,
        });
        gsap.to(p.position, {
          x: p.position.x + (Math.random() - 0.5) * 0.3,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.15,
        });
        gsap.to(p.material, {
          opacity: 0.2 + Math.random() * 0.5,
          duration: 2 + Math.random(),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, [], 'diorama');

    // Pointer interaction
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (sceneRef.current) {
        sceneRef.current.targetTiltX = y * 0.15;
        sceneRef.current.targetTiltY = x * 0.15;
      }
    };

    container.addEventListener('pointermove', handlePointerMove);

    // Render loop
    const animate = () => {
      if (!sceneRef.current) return;
      const s = sceneRef.current;

      s.currentTiltX += (s.targetTiltX - s.currentTiltX) * 0.05;
      s.currentTiltY += (s.targetTiltY - s.currentTiltY) * 0.05;

      s.wrapper.rotation.x = s.currentTiltX;
      s.wrapper.rotation.z = s.currentTiltY;

      s.renderer.render(s.scene, s.camera);
      s.animFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container || !sceneRef.current) return;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      const a = w / h;
      const cs = 18;
      sceneRef.current.camera.left = -cs * a;
      sceneRef.current.camera.right = cs * a;
      sceneRef.current.camera.updateProjectionMatrix();
      sceneRef.current.renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animFrameId);
        sceneRef.current.renderer.dispose();
        if (container.contains(sceneRef.current.renderer.domElement)) {
          container.removeChild(sceneRef.current.renderer.domElement);
        }
      }
      sceneRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1,
      }}
    />
  );
}
