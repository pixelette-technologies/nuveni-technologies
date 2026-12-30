'use client';

/**
 * Draws the hero assembly once. The still underneath stays up until the first
 * frame, and again if the context is lost.
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  ASSEMBLY_SECONDS,
  createVoxels,
  frameAt,
  poseAt,
  type Voxel,
  type VoxelKind,
} from './voxels';

const CELL = 0.118;

function makeRoom(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  const sky = document.createElement('canvas');
  sky.width = 4;
  sky.height = 64;
  const ctx = sky.getContext('2d');
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 64);
    gradient.addColorStop(0, '#1b4332');
    gradient.addColorStop(0.45, '#2d6a4f');
    gradient.addColorStop(1, '#133024');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 4, 64);
  }
  const skyTex = new THREE.CanvasTexture(sky);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  room.add(
    new THREE.Mesh(
      new THREE.BoxGeometry(18, 12, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide }),
    ),
  );
  const panel = (color: string, intensity: number, position: [number, number, number]) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      }),
    );
    mesh.position.set(...position);
    mesh.scale.set(3.2, 2.2, 1);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel('#fff8f2', 2.6, [2.4, 3.2, 4]);
  panel('#d8eee3', 1.5, [-3.6, 1.4, 2.2]);
  panel('#52b788', 1.05, [0.4, -2.2, 3]);
  const target = pmrem.fromScene(room, 0.04);
  pmrem.dispose();
  room.traverse(object => {
    const mesh = object as THREE.Mesh;
    mesh.geometry?.dispose();
    const material = mesh.material as THREE.Material | undefined;
    material?.dispose();
  });
  skyTex.dispose();
  return target.texture;
}

function buildField(
  voxels: Voxel[],
  kind: VoxelKind,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
) {
  const list = voxels.filter(voxel => voxel.kind === kind);
  const mesh = new THREE.InstancedMesh(geometry, material, list.length);
  mesh.frustumCulled = false;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const color = new THREE.Color();
  list.forEach((voxel, index) => {
    color.set(voxel.color);
    mesh.setColorAt(index, color);
  });
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return { mesh, list };
}

export function HeroPixelsMark({
  onLive,
  onFail,
  onSettled,
}: {
  onLive: () => void;
  onFail: () => void;
  onSettled: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onLiveRef = useRef(onLive);
  const onFailRef = useRef(onFail);
  const onSettledRef = useRef(onSettled);
  onLiveRef.current = onLive;
  onFailRef.current = onFail;
  onSettledRef.current = onSettled;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      onFailRef.current();
      return;
    }

    let stopped = false;
    const onLost = (event: Event) => {
      event.preventDefault();
      if (!stopped) onFailRef.current();
    };
    canvas.addEventListener('webglcontextlost', onLost);

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.environment = makeRoom(renderer);

    const camera = new THREE.PerspectiveCamera(27, 1, 0.05, 40);
    const voxels = createVoxels();
    const geometry = new RoundedBoxGeometry(CELL * 0.92, CELL * 0.92, CELL * 0.92, 2, CELL * 0.2);

    const satin = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.72,
      roughness: 0.24,
      envMapIntensity: 1.15,
    });
    const visor = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.38,
      roughness: 0.52,
      envMapIntensity: 0.4,
    });
    const eye = new THREE.MeshBasicMaterial({ color: '#f4e9fb' });
    const pale = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.58,
      roughness: 0.3,
      envMapIntensity: 0.9,
    });
    const deep = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      metalness: 0.6,
      roughness: 0.34,
      envMapIntensity: 0.85,
    });

    const fields = [
      buildField(voxels, 'metal', geometry, satin),
      buildField(voxels, 'visor', geometry, visor),
      buildField(voxels, 'eye', geometry, eye),
      buildField(voxels, 'pale', geometry, pale),
      buildField(voxels, 'deep', geometry, deep),
    ];
    for (const field of fields) scene.add(field.mesh);

    const shade = document.createElement('canvas');
    shade.width = 256;
    shade.height = 256;
    const shadeCtx = shade.getContext('2d');
    const shadeMap = new THREE.CanvasTexture(shade);
    if (shadeCtx) {
      const fade = shadeCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
      fade.addColorStop(0, 'rgba(10, 0, 20, 0.42)');
      fade.addColorStop(0.55, 'rgba(10, 0, 20, 0.16)');
      fade.addColorStop(1, 'rgba(10, 0, 20, 0)');
      shadeCtx.fillStyle = fade;
      shadeCtx.fillRect(0, 0, 256, 256);
      shadeMap.needsUpdate = true;
    }
    shadeMap.colorSpace = THREE.SRGBColorSpace;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(1.7, 0.95),
      new THREE.MeshBasicMaterial({
        map: shadeMap,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.02, 0.02);
    scene.add(floor);

    scene.add(new THREE.AmbientLight('#b7dcc8', 0.42));
    const fill = new THREE.DirectionalLight('#d8eee3', 0.55);
    fill.position.set(-3.2, 1.8, 2.1);
    scene.add(fill);
    const key = new THREE.DirectionalLight('#fff6ee', 2.15);
    key.position.set(2.6, 5.4, 3.8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 0.4;
    key.shadow.camera.far = 16;
    key.shadow.camera.left = -3.2;
    key.shadow.camera.right = 3.2;
    key.shadow.camera.top = 3.4;
    key.shadow.camera.bottom = -1.4;
    key.shadow.bias = -0.00035;
    scene.add(key);
    const rim = new THREE.DirectionalLight('#ffffff', 0.28);
    rim.position.set(0.2, 2.2, -3.4);
    scene.add(rim);

    const dummy = new THREE.Object3D();
    const wink = (elapsed: number, side: number) => {
      if (elapsed < ASSEMBLY_SECONDS + 0.45 || side >= 0) return 1;
      const beat = (elapsed - ASSEMBLY_SECONDS) % 4.8;
      const close = 0.14;
      const hold = 0.55;
      const open = 0.24;
      const at = beat - 1.1;
      if (at < 0 || at > close + hold + open) return 1;
      const shut = (u: number) => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;
      if (at < close) return 1 - shut(at / close);
      if (at < close + hold) return 0;
      return shut((at - close - hold) / open);
    };
    const write = (clock: number, elapsed: number) => {
      for (const field of fields) {
        field.list.forEach((voxel, index) => {
          const pose = poseAt(voxel, clock);
          const lid = voxel.kind === 'eye' ? wink(elapsed, voxel.x) : 1;
          dummy.position.set(pose.x, pose.y - (1 - lid) * CELL * 0.28, pose.z);
          dummy.rotation.set(pose.rx, pose.ry, pose.rz);
          dummy.scale.set(pose.s, pose.s * lid, pose.s);
          dummy.updateMatrix();
          field.mesh.setMatrixAt(index, dummy.matrix);
        });
        field.mesh.instanceMatrix.needsUpdate = true;
      }
    };

    let time = 0;
    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width < 2 || height < 2) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      const frame = frameAt(voxels, width / height);
      camera.fov = frame.fov;
      camera.aspect = width / height;
      camera.position.set(...frame.position);
      camera.lookAt(...frame.look);
      camera.updateProjectionMatrix();
      write(time, time);
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    let start = 0;
    let frameId = 0;
    let sawFrame = false;
    let settled = false;
    const loop = (now: number) => {
      if (stopped) return;
      if (!start) start = now;
      const elapsed = (now - start) / 1000;
      time = Math.min(ASSEMBLY_SECONDS, elapsed);
      write(time, elapsed);
      renderer.render(scene, camera);
      if (!sawFrame) {
        sawFrame = true;
        onLiveRef.current();
      }
      if (time >= ASSEMBLY_SECONDS && !settled) {
        settled = true;
        onSettledRef.current();
      }
      frameId = window.requestAnimationFrame(loop);
    };
    write(0, 0);
    frameId = window.requestAnimationFrame(loop);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      geometry.dispose();
      satin.dispose();
      visor.dispose();
      eye.dispose();
      pale.dispose();
      deep.dispose();
      floor.geometry.dispose();
      shadeMap.dispose();
      (floor.material as THREE.Material).dispose();
      scene.environment?.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} />;
}

export default HeroPixelsMark;
