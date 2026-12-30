'use client';

/**
 * Glossy 3D stand-in for the hero mark.
 *
 * The flat tree in public/nuveni-mark.svg is not edited. These meshes are
 * extruded from that file at runtime. HeroTreeMount is the only thing the
 * homepage adds; removing it restores the flat mark.
 *
 * The outer group follows the pointer. The inner group keeps turning left
 * to right for as long as the canvas is drawing.
 */

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

// Flat mark is #661a8f. Shading pulls that hex down, so the pigment sits a step lighter.
const BRAND_LIT = '#902ca7';
const MAX_YAW = 0.52;
const MAX_PITCH = 0.34;
// One left-to-right turn every 7 seconds, for as long as the canvas draws.
const FLIP_Y = (Math.PI * 2) / 7;

const extrudeSettings: THREE.ExtrudeGeometryOptions = {
  depth: 2.6,
  bevelEnabled: true,
  bevelThickness: 0.95,
  bevelSize: 0.22,
  bevelOffset: 0,
  bevelSegments: 5,
  curveSegments: 10,
  steps: 1,
};

function puff(geometry: THREE.ExtrudeGeometry) {
  const position = geometry.attributes.position;
  geometry.computeVertexNormals();
  const normal = geometry.attributes.normal;
  for (let i = 0; i < position.count; i++) {
    const nz = normal.getZ(i);
    const dome = Math.max(0, nz) * 0.55;
    position.setXYZ(
      i,
      position.getX(i) + normal.getX(i) * 0.06,
      position.getY(i) + normal.getY(i) * 0.06,
      position.getZ(i) + normal.getZ(i) * (0.12 + dome),
    );
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();
}

function buildTree(svgText: string) {
  try {
    const parsed = new SVGLoader().parse(svgText);
    const inner = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];

    parsed.paths.forEach((path, index) => {
      let shapes: THREE.Shape[] = [];
      try {
        shapes = path.toShapes();
      } catch {
        return;
      }
      shapes.forEach(shape => {
        let geometry: THREE.ExtrudeGeometry;
        try {
          geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
          puff(geometry);
        } catch {
          return;
        }
        geometries.push(geometry);
        const mesh = new THREE.Mesh(geometry);
        mesh.position.z = index * 0.035;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        inner.add(mesh);
      });
    });

    if (inner.children.length === 0) {
      return null;
    }

    inner.scale.y = -1;
    inner.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    const center = box.getCenter(new THREE.Vector3());
    inner.position.sub(center);

    const outer = new THREE.Group();
    outer.add(inner);
    outer.userData.geometries = geometries;
    return outer;
  } catch {
    return null;
  }
}

function disposeTree(group: THREE.Group) {
  const geometries = group.userData.geometries as THREE.BufferGeometry[] | undefined;
  geometries?.forEach(geometry => geometry.dispose());
}

function Studio() {
  const { gl, scene } = useThree();

  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new THREE.Scene();
    const geo = new THREE.PlaneGeometry(1, 1);
    const panel = (
      color: string,
      intensity: number,
      position: [number, number, number],
      scale: [number, number, number],
    ) => {
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(color).multiplyScalar(intensity),
          side: THREE.DoubleSide,
        }),
      );
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      mesh.lookAt(0, 0, 0);
      room.add(mesh);
    };

    const sky = document.createElement('canvas');
    sky.width = 4;
    sky.height = 64;
    const ctx = sky.getContext('2d');
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 0, 64);
      gradient.addColorStop(0, '#5c1880');
      gradient.addColorStop(0.5, '#8a32b4');
      gradient.addColorStop(1, '#4a1468');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 4, 64);
    }
    const skyTex = new THREE.CanvasTexture(sky);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    room.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(16, 12, 16),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide }),
      ),
    );

    panel('#fffaf2', 3.4, [2.2, 3.6, 3.4], [1.2, 1.2, 1]);
    panel('#fff4ea', 3.6, [0.15, 5.4, 1.4], [3.4, 0.28, 1]);
    panel('#fff4ea', 2.8, [0.15, -4.8, 1.2], [3.4, 0.28, 1]);
    panel('#fff7f2', 2.6, [-5.6, 0.2, 1.3], [0.28, 3.6, 1]);
    panel('#fff7f2', 2.6, [5.6, 0.2, 1.3], [0.28, 3.6, 1]);
    panel('#8a32b4', 2.4, [-4.2, 1.2, -1.6], [5, 3.5, 1]);
    panel('#6a2088', 1.4, [0, -2.8, 1.2], [6, 4, 1]);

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
  }, [gl]);

  useEffect(() => {
    scene.environment = envMap;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.12;
    return () => {
      scene.environment = null;
      envMap.dispose();
    };
  }, [envMap, gl, scene]);

  return (
    <>
      <ambientLight intensity={0.42} color={BRAND_LIT} />
      <directionalLight color="#fff8f2" intensity={1.65} position={[3.4, 5.2, 4.4]} />
      <directionalLight color="#f3e4ff" intensity={0.42} position={[-4.2, 1.6, 2.4]} />
      <directionalLight color="#ffffff" intensity={0.4} position={[-1.2, 3.2, -4.5]} />
      {/* Grazing lights. They catch the bevels on the top, bottom, and sides. */}
      <directionalLight color="#fff6ee" intensity={0.95} position={[0.15, 9, 0.45]} />
      <directionalLight color="#fff6ee" intensity={0.75} position={[0.1, -8, 0.4]} />
      <directionalLight color="#fff4f8" intensity={0.7} position={[-9, 0.2, 0.55]} />
      <directionalLight color="#fff4f8" intensity={0.7} position={[9, 0.15, 0.55]} />
    </>
  );
}

function Tree({ svgText, onReady }: { svgText: string; onReady: () => void }) {
  const [group, setGroup] = useState<THREE.Group | null>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const flipRef = useRef<THREE.Group>(null);
  const aim = useRef({ x: 0, y: 0 });
  const ready = useRef(false);
  const { gl, camera, size } = useThree();

  useEffect(() => {
    const next = buildTree(svgText);
    setGroup(next);
    return () => {
      if (next) disposeTree(next);
    };
  }, [svgText]);

  useEffect(() => {
    if (!group) return;
    const perspective = camera as THREE.PerspectiveCamera;
    const box = new THREE.Box3().setFromObject(group);
    const bounds = box.getSize(new THREE.Vector3());
    const fov = (perspective.fov * Math.PI) / 180;
    const fill = 0.66;
    const distY = bounds.y / 2 / Math.tan(fov / 2) / fill;
    const distX = bounds.x / 2 / (Math.tan(fov / 2) * perspective.aspect) / fill;
    perspective.position.set(0, 0, Math.max(distX, distY));
    perspective.near = 0.1;
    perspective.far = perspective.position.z + bounds.z + 40;
    perspective.lookAt(0, 0, 0);
    perspective.updateProjectionMatrix();
  }, [camera, group, size.width, size.height]);

  useEffect(() => {
    const canvas = gl.domElement;
    const onMove = (event: PointerEvent) => {
      const hero = canvas.closest('.hero-screen');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        aim.current.x = 0;
        aim.current.y = 0;
        return;
      }
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      aim.current.y = THREE.MathUtils.clamp(nx, -1, 1) * MAX_YAW;
      aim.current.x = THREE.MathUtils.clamp(-ny, -1, 1) * MAX_PITCH;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [gl]);

  useFrame((_, delta) => {
    const tilt = tiltRef.current;
    const flip = flipRef.current;
    if (!group || !tilt || !flip) return;
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    const step = Math.min(delta, 0.05);
    tilt.rotation.y = THREE.MathUtils.damp(tilt.rotation.y, aim.current.y, 5, step);
    tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, aim.current.x, 5, step);
    flip.rotation.y += step * FLIP_Y;
  });

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: BRAND_LIT,
        roughness: 0.11,
        metalness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.035,
        sheen: 0.55,
        sheenColor: new THREE.Color('#f3e2ff'),
        sheenRoughness: 0.22,
        reflectivity: 0.85,
        envMapIntensity: 1.25,
        side: THREE.DoubleSide,
      }),
    [],
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useEffect(() => {
    if (!group) return;
    group.traverse(object => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh) mesh.material = material;
    });
  }, [group, material]);

  if (!group) return null;

  return (
    <group ref={tiltRef}>
      <group ref={flipRef}>
        <primitive object={group} />
      </group>
    </group>
  );
}

export function HeroTreeMark({
  active,
  onLive,
}: {
  active: boolean;
  onLive: () => void;
}) {
  const [svgText, setSvgText] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch('/nuveni-mark.svg')
      .then(response => {
        if (!response.ok) throw new Error('mark');
        return response.text();
      })
      .then(text => {
        if (alive) setSvgText(text);
      })
      .catch(() => {
        /* The flat SVG in the ring stays visible. */
      });
    return () => {
      alive = false;
    };
  }, []);

  if (!svgText) return null;

  return (
    <Canvas
      camera={{ fov: 30, position: [0, 0, 90], near: 0.1, far: 400 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent', pointerEvents: 'none' }}
    >
      <Studio />
      <Tree onReady={onLive} svgText={svgText} />
    </Canvas>
  );
}

export default HeroTreeMark;
