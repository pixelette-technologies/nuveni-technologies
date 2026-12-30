/**
 * Homepage hero voxels. One set of pixels scatters in from the right, then
 * settles into an agent, a short sweep, and two tile slabs that close along
 * a stepped seam. Positions are deterministic so the still matches the hold.
 */

export const ASSEMBLY_SECONDS = 3;

const CELL = 0.118;

export type VoxelKind = 'metal' | 'visor' | 'eye' | 'pale' | 'deep';
export type VoxelRole = 'agent' | 'sweep' | 'tile';

export type Voxel = {
  role: VoxelRole;
  kind: VoxelKind;
  x: number;
  y: number;
  z: number;
  ox: number;
  oy: number;
  oz: number;
  jx: number;
  rx: number;
  ry: number;
  rz: number;
  delay: number;
  duration: number;
  color: string;
};

const METAL = ['#e8f5ee', '#d8eee3', '#b7dcc8', '#8fc9ab', '#52b788', '#2d6a4f'];
const PALE = ['#f4faf6', '#e8f5ee', '#d8eee3', '#b7dcc8'];
const DEEP = ['#1b4332', '#133024', '#2d6a4f', '#081c15'];

function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function easeOutCubic(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - (1 - t) ** 3;
}

function metalColor(height: number, n: number) {
  const band = height > 1 ? METAL.slice(0, 3) : height < -1 ? METAL.slice(3) : METAL.slice(1, 5);
  return band[Math.floor(hash(n + 5) * band.length)] ?? METAL[2];
}

function scatter(index: number, role: VoxelRole, side: number) {
  const reach = 0.5 + hash(index + 3) * 0.85;
  const timing =
    role === 'tile'
      ? { delay: 0.04 + hash(index + 9) * 0.14, duration: 1.58, jx: side * 0.62 }
      : role === 'sweep'
        ? { delay: 0.16 + hash(index + 9) * 0.18, duration: 1.82, jx: 0 }
        : { delay: hash(index + 9) * 0.1, duration: 1.38, jx: 0 };
  return {
    ox: (1.7 + hash(index + 2) * 5.1) * reach,
    oy: (0.15 + hash(index + 4) * 2.6) * reach,
    oz: (hash(index + 6) - 0.5) * 2.6 * reach,
    rx: (hash(index + 8) - 0.5) * 1.5,
    ry: (hash(index + 10) - 0.5) * 1.9,
    rz: (hash(index + 12) - 0.5) * 1.3,
    ...timing,
  };
}

function containFlight(voxels: Voxel[]) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const voxel of voxels) {
    const pose = poseAt(voxel, ASSEMBLY_SECONDS);
    minX = Math.min(minX, pose.x);
    minY = Math.min(minY, pose.y);
    maxX = Math.max(maxX, pose.x);
    maxY = Math.max(maxY, pose.y);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const width = maxX - minX + CELL * 2;
  const height = maxY - minY + CELL * 2;
  const tan = Math.tan((27 * Math.PI) / 360);
  const aspect = 0.72;
  const dist = Math.max(height / 2 / tan, width / 2 / (tan * aspect)) * 1.48;
  const halfW = dist * tan * aspect;
  const halfH = dist * tan;
  const pad = CELL * 2.2;
  const minBoundX = cx - halfW + pad;
  const maxBoundX = cx + halfW - pad;
  const minBoundY = cy - halfH + pad;
  const maxBoundY = cy + halfH - pad;

  for (const voxel of voxels) {
    voxel.oz *= 0.2;
    const startX = voxel.x + voxel.ox + voxel.jx;
    const startY = voxel.y + voxel.oy;
    if (startX > maxBoundX) voxel.ox -= startX - maxBoundX;
    if (startX < minBoundX) voxel.ox -= startX - minBoundX;
    if (startY > maxBoundY) voxel.oy -= startY - maxBoundY;
    if (startY < minBoundY) voxel.oy -= startY - minBoundY;
  }
}

export function poseAt(voxel: Voxel, time: number) {
  const gather = easeOutCubic((time - voxel.delay) / voxel.duration);
  const join =
    voxel.role === 'tile' ? 1 - easeOutCubic((time - 2.02) / 0.72) : 0;
  const spin = 1 - gather;
  return {
    x: voxel.x + voxel.ox * (1 - gather) + voxel.jx * join,
    y: voxel.y + voxel.oy * (1 - gather),
    z: voxel.z + voxel.oz * (1 - gather),
    rx: voxel.rx * spin,
    ry: voxel.ry * spin,
    rz: voxel.rz * spin,
    s: 0.74 + 0.26 * gather,
  };
}

export function frameAt(voxels: Voxel[], aspect: number) {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  for (const voxel of voxels) {
    const pose = poseAt(voxel, ASSEMBLY_SECONDS);
    minX = Math.min(minX, pose.x);
    minY = Math.min(minY, pose.y);
    minZ = Math.min(minZ, pose.z);
    maxX = Math.max(maxX, pose.x);
    maxY = Math.max(maxY, pose.y);
    maxZ = Math.max(maxZ, pose.z);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const cz = (minZ + maxZ) / 2;
  const height = maxY - minY + CELL * 2;
  const width = maxX - minX + CELL * 2;
  const fov = 27;
  const tan = Math.tan((fov * Math.PI) / 360);
  const distY = height / 2 / tan;
  const distX = width / 2 / (tan * Math.max(0.72, aspect));
  const dist = Math.max(distX, distY) * 1.48;
  return {
    fov,
    position: [cx, cy + height * 0.02, cz + dist] as const,
    look: [cx, cy - height * 0.04, cz] as const,
  };
}

export function createVoxels() {
  const voxels: Voxel[] = [];
  let n = 0;

  const push = (
    kind: VoxelKind,
    role: VoxelRole,
    lx: number,
    ly: number,
    lz: number,
    color: string,
    origin: 'head' | 'tile',
  ) => {
    const side = kind === 'pale' ? -1 : kind === 'deep' ? 1 : 0;
    const placed =
      origin === 'head'
        ? { x: lx * CELL, y: (15 + ly) * CELL, z: lz * CELL }
        : { x: lx * CELL, y: ly * CELL, z: lz * CELL };
    voxels.push({
      role,
      kind,
      ...placed,
      color,
      ...scatter(n, role, side),
    });
    n += 1;
  };

  const radius = 7.4;
  const shell: { lx: number; ly: number; lz: number }[] = [];
  const frontOf = new Map<string, number>();
  for (let lx = -8; lx <= 8; lx += 1) {
    for (let ly = -8; ly <= 8; ly += 1) {
      for (let lz = -8; lz <= 8; lz += 1) {
        const distance = Math.hypot(lx, ly, lz);
        if (distance > radius || distance < radius - 1.7) continue;
        shell.push({ lx, ly, lz });
        const key = `${lx}:${ly}`;
        frontOf.set(key, Math.max(frontOf.get(key) ?? -99, lz));
      }
    }
  }
  for (const cell of shell) {
    const ax = Math.abs(cell.lx);
    const front = cell.lz === frontOf.get(`${cell.lx}:${cell.ly}`);
    const eye =
      front &&
      ax > 1.15 &&
      (ax - 2.4) ** 2 / 2.2 + (cell.ly + 0.45) ** 2 / 4.6 < 1;
    const visor = front && !eye && ax <= 4.4 && cell.ly <= 1.5 && cell.ly >= -2.8;
    if (eye) push('eye', 'agent', cell.lx, cell.ly, cell.lz, '#f4faf6', 'head');
    else if (visor) push('visor', 'agent', cell.lx, cell.ly, cell.lz, '#0f1110', 'head');
    else push('metal', 'agent', cell.lx, cell.ly, cell.lz, metalColor(cell.ly, n), 'head');
  }

  for (const sign of [-1, 1] as const) {
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          if (Math.hypot(x, y, z) > 1.35) continue;
          push(
            'metal',
            'agent',
            sign * (radius + 1.55) + x * 0.92,
            -0.4 + y * 0.9,
            z * 0.85,
            '#d8eee3',
            'head',
          );
        }
      }
    }
  }

  const seamAt = [-2, -1, -1, 1, 1, 2, 2, 0, 0];
  for (let iz = -4; iz <= 4; iz += 1) {
    const seam = seamAt[iz + 4] ?? 0;
    for (let ix = -7; ix <= 7; ix += 1) {
      for (let iy = 0; iy <= 2; iy += 1) {
        const deep = ix >= seam;
        push(
          deep ? 'deep' : 'pale',
          'tile',
          ix,
          iy,
          iz,
          (deep ? DEEP : PALE)[(Math.abs(ix) + iz + iy) & 3] ?? PALE[0],
          'tile',
        );
      }
    }
  }

  const chinY = (15 - 7.05) * CELL;
  const seamY = 2.35 * CELL;
  const from = { x: 0, y: chinY, z: 0.16 };
  const control = { x: -0.16, y: (chinY + seamY) / 2, z: 0.24 };
  const to = { x: 0.04, y: seamY, z: 0.06 };
  for (let step = 0; step < 12; step += 1) {
    const t = step / 11;
    const u = 1 - t;
    voxels.push({
      role: 'sweep',
      kind: 'metal',
      x: u * u * from.x + 2 * u * t * control.x + t * t * to.x,
      y: u * u * from.y + 2 * u * t * control.y + t * t * to.y,
      z: u * u * from.z + 2 * u * t * control.z + t * t * to.z,
      color: step < 6 ? '#d8eee3' : '#8fc9ab',
      ...scatter(n, 'sweep', 0),
    });
    n += 1;
  }

  containFlight(voxels);
  return voxels;
}
