import { useEffect, useRef } from 'react';

interface PrismCanvasProps {
  isIvory: boolean;
}

type Vec3 = [number, number, number];

interface Face {
  verts: Vec3[];
  baseColor: [number, number, number];
  strokeColor: string;
  opacity: number;
}

// Build extruded 3D prism faces from a 2D polygon (centered around 60,60 in 120x120 SVG space)
function extrudePoly(
  pts2d: [number, number][],
  zFront: number,
  zBack: number,
  baseColor: [number, number, number],
  strokeColor: string,
  opacity = 0.92
): Face[] {
  const norm = (x: number, y: number, z: number): Vec3 => [(x - 60) / 36, (y - 60) / 36, z];
  const front: Vec3[] = pts2d.map(([x, y]) => norm(x, y, zFront));
  const back: Vec3[] = [...pts2d].reverse().map(([x, y]) => norm(x, y, zBack));
  const faces: Face[] = [
    { verts: front, baseColor, strokeColor, opacity },
    { verts: back, baseColor: baseColor.map((c) => Math.round(c * 0.65)) as [number, number, number], strokeColor, opacity },
  ];

  for (let i = 0; i < pts2d.length; i++) {
    const a = pts2d[i];
    const b = pts2d[(i + 1) % pts2d.length];
    faces.push({
      verts: [
        norm(a[0], a[1], zFront),
        norm(b[0], b[1], zFront),
        norm(b[0], b[1], zBack),
        norm(a[0], a[1], zBack),
      ],
      baseColor: baseColor.map((c) => Math.round(c * 0.78)) as [number, number, number],
      strokeColor,
      opacity: opacity * 0.95,
    });
  }
  return faces;
}

const APEX_FACES: Face[] = [
  // Left ascendant electric violet blade
  ...extrudePoly(
    [[20, 98], [56, 20], [72, 20], [36, 98]],
    0.26,
    -0.26,
    [139, 92, 246],
    'rgba(196, 181, 253, 0.45)',
    0.9
  ),
  // Right descending deep violet facet
  ...extrudePoly(
    [[77, 46], [100, 98], [83, 98], [68, 64]],
    0.22,
    -0.22,
    [98, 48, 210],
    'rgba(167, 139, 250, 0.4)',
    0.92
  ),
  // Floating Champagne Gold keystone prism (proud in Z for crystalline depth)
  ...extrudePoly(
    [[50, 74], [75, 46], [82, 62], [57, 90]],
    0.42,
    -0.08,
    [224, 184, 72],
    'rgba(250, 240, 202, 0.72)',
    0.96
  ),
];

function rotateVec([x, y, z]: Vec3, rx: number, ry: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  // Rotate around X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
}

function faceNormal(v: Vec3[]): Vec3 {
  const ux = v[1][0] - v[0][0];
  const uy = v[1][1] - v[0][1];
  const uz = v[1][2] - v[0][2];
  const vx = v[2][0] - v[0][0];
  const vy = v[2][1] - v[0][1];
  const vz = v[2][2] - v[0][2];
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

export function PrismCanvas({ isIvory }: PrismCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ivoryRef = useRef(isIvory);
  ivoryRef.current = isIvory;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { tx: 0, ty: 0, x: 0, y: 0 };
    let scrollY = 0;

    // 48 subtle 3D ambient dust motes
    const motes = Array.from({ length: 48 }, (_, i) => ({
      x: (Math.random() - 0.5) * 6.5,
      y: (Math.random() - 0.5) * 4.5,
      z: (Math.random() - 0.5) * 4.5,
      r: 0.7 + Math.random() * 1.4,
      gold: i % 3 === 0,
      speed: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const lightDir: Vec3 = [0.42, -0.55, 0.72];
    const lLen = Math.hypot(...lightDir);
    lightDir[0] /= lLen;
    lightDir[1] /= lLen;
    lightDir[2] /= lLen;

    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.055;
      mouse.y += (mouse.ty - mouse.y) * 0.055;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const scrollFactor = Math.min(scrollY / 900, 1);
      const cy = height * 0.5;
      const scale = Math.min(width, height) * 0.31;
      const fov = 4.6;

      // Subtle crystalline halo behind the 3D prism
      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 1.9);
      if (ivoryRef.current) {
        glow.addColorStop(0, 'rgba(124, 58, 237, 0.12)');
        glow.addColorStop(0.5, 'rgba(184, 142, 42, 0.08)');
        glow.addColorStop(1, 'rgba(246, 243, 236, 0)');
      } else {
        glow.addColorStop(0, 'rgba(124, 58, 237, 0.24)');
        glow.addColorStop(0.45, 'rgba(212, 175, 55, 0.09)');
        glow.addColorStop(1, 'rgba(9, 9, 13, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Orbital ring wireframe (Igloo-style precision geometry)
      const ry = t * 0.28 + mouse.x * 0.55 + scrollFactor * 1.4;
      const rx = Math.sin(t * 0.35) * 0.16 - mouse.y * 0.38;

      ctx.save();
      ctx.beginPath();
      const ringSteps = 64;
      for (let i = 0; i <= ringSteps; i++) {
        const ang = (i / ringSteps) * Math.PI * 2;
        const p = rotateVec([Math.cos(ang) * 1.95, Math.sin(ang) * 0.35, Math.sin(ang) * 1.95], rx + 0.35, ry * 0.65);
        const persp = fov / (fov - p[2]);
        const px = cx + p[0] * scale * persp;
        const py = cy + p[1] * scale * persp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = ivoryRef.current ? 'rgba(168, 130, 32, 0.2)' : 'rgba(212, 175, 55, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Floating 3D dust motes
      for (const m of motes) {
        const mx = m.x + Math.sin(t * m.speed + m.phase) * 0.22;
        const my = m.y + Math.cos(t * m.speed * 0.8 + m.phase) * 0.22;
        const p = rotateVec([mx, my, m.z], rx * 0.3, ry * 0.25);
        const persp = fov / (fov - p[2]);
        if (persp <= 0) continue;
        const px = cx + p[0] * scale * persp;
        const py = cy + p[1] * scale * persp;
        const alpha = Math.max(0.08, Math.min(0.65, (p[2] + 2.5) / 5));
        ctx.beginPath();
        ctx.arc(px, py, m.r * persp, 0, Math.PI * 2);
        ctx.fillStyle = m.gold
          ? `rgba(212, 175, 55, ${alpha})`
          : ivoryRef.current
          ? `rgba(109, 40, 217, ${alpha * 0.55})`
          : `rgba(184, 160, 255, ${alpha * 0.7})`;
        ctx.fill();
      }

      // Project & depth-sort 3D Apex Prism faces
      const projected = APEX_FACES.map((face) => {
        const rotVerts = face.verts.map((v) => rotateVec(v, rx, ry));
        const avgZ = rotVerts.reduce((s, v) => s + v[2], 0) / rotVerts.length;
        const n = faceNormal(rotVerts);
        const ndotl = Math.abs(n[0] * lightDir[0] + n[1] * lightDir[1] + n[2] * lightDir[2]);
        const shade = 0.48 + ndotl * 0.68;

        const pts = rotVerts.map((v) => {
          const persp = fov / (fov - v[2]);
          return [cx + v[0] * scale * persp, cy + v[1] * scale * persp] as [number, number];
        });

        return { face, avgZ, shade, pts };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const { face, shade, pts } of projected) {
        const [r, g, b] = face.baseColor;
        const cr = Math.min(255, Math.round(r * shade));
        const cg = Math.min(255, Math.round(g * shade));
        const cb = Math.min(255, Math.round(b * shade));

        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();

        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${face.opacity})`;
        ctx.fill();
        ctx.strokeStyle = face.strokeColor;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none"
    />
  );
}
