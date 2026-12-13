/* Hana UI React: ```stl 3D 보기(지연 로드). ASCII STL을 캔버스 2D에 평면 음영으로 그린다(three.js 없이).
 * 끌어서 돌리고, 방향 키로 돌리고, 두 번 누르면 처음 각도로. */
import * as React from 'react';
import { DiagramFallback, resolveColor, shortError, useThemeKey, type MarkdownFenceProps } from './_md-diagram';

const HEIGHT = 320;
const START = { yaw: -0.65, pitch: 1.05 };

function parseStl(src: string): Float32Array {
  if (!/^\s*solid\b/i.test(src) || !/\bfacet\b/i.test(src)) throw new Error('Not an ASCII STL (solid … facet … vertex)');
  const v: number[] = [];
  const re = /vertex\s+(\S+)\s+(\S+)\s+(\S+)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) v.push(Number(m[1]), Number(m[2]), Number(m[3]));
  if (v.length < 9 || v.some((n) => !Number.isFinite(n))) throw new Error('No triangles');
  const tri = new Float32Array(v.slice(0, v.length - (v.length % 9)));
  // 가운데로 옮기고 가장 긴 변이 1이 되게
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < tri.length; i++) {
    const k = i % 3;
    if (tri[i] < min[k]) min[k] = tri[i];
    if (tri[i] > max[k]) max[k] = tri[i];
  }
  const size = Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2]) || 1;
  for (let i = 0; i < tri.length; i++) {
    const k = i % 3;
    tri[i] = (tri[i] - (min[k] + max[k]) / 2) / size;
  }
  return tri;
}

function draw(ctx: CanvasRenderingContext2D, tri: Float32Array, w: number, h: number, yaw: number, pitch: number, base: [number, number, number]) {
  const n = tri.length / 9;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  // z가 위인 모델을 yaw(z축) → pitch(x축)로 돌린 뒤 정사영. 화면 x = x, 화면 위 = z', 깊이 = y'
  const pts = new Float32Array(tri.length);
  for (let i = 0; i < tri.length; i += 3) {
    const x = tri[i] * cy - tri[i + 1] * sy;
    const y = tri[i] * sy + tri[i + 1] * cy;
    const z = tri[i + 2];
    pts[i] = x;
    pts[i + 1] = y * cp + z * sp;
    pts[i + 2] = -y * sp + z * cp;
  }
  const order = new Uint32Array(n);
  const depth = new Float32Array(n);
  for (let t = 0; t < n; t++) {
    order[t] = t;
    depth[t] = pts[t * 9 + 1] + pts[t * 9 + 4] + pts[t * 9 + 7];
  }
  order.sort((a, b) => depth[b] - depth[a]);
  const scale = Math.min(w, h) * 0.78;
  const ox = w / 2;
  const oy = h / 2;
  const L = [-0.35, -0.75, 0.55];
  const ll = Math.hypot(L[0], L[1], L[2]);
  ctx.clearRect(0, 0, w, h);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 0.6;
  for (const t of order) {
    const o = t * 9;
    const ax = pts[o + 3] - pts[o], ay = pts[o + 4] - pts[o + 1], az = pts[o + 5] - pts[o + 2];
    const bx = pts[o + 6] - pts[o], by = pts[o + 7] - pts[o + 1], bz = pts[o + 8] - pts[o + 2];
    const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    const lam = Math.abs((nx * L[0] + ny * L[1] + nz * L[2]) / (nl * ll));
    const k = 0.42 + 0.58 * lam;
    const c = `rgb(${Math.round(base[0] * k)},${Math.round(base[1] * k)},${Math.round(base[2] * k)})`;
    ctx.fillStyle = c;
    ctx.strokeStyle = c;
    ctx.beginPath();
    ctx.moveTo(ox + pts[o] * scale, oy - pts[o + 2] * scale);
    ctx.lineTo(ox + pts[o + 3] * scale, oy - pts[o + 5] * scale);
    ctx.lineTo(ox + pts[o + 6] * scale, oy - pts[o + 8] * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export default function StlViewer({ code, language }: MarkdownFenceProps) {
  const parsed = React.useMemo(() => {
    try {
      return { tri: parseStl(code) };
    } catch (e) {
      return { error: shortError(e) };
    }
  }, [code]);
  const box = React.useRef<HTMLDivElement>(null);
  const cv = React.useRef<HTMLCanvasElement>(null);
  const theme = useThemeKey(box);
  const [angle, setAngle] = React.useState(START);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const c = cv.current;
    if (!c || !width || !theme || !('tri' in parsed) || !parsed.tri) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(width * dpr);
    c.height = Math.round(HEIGHT * dpr);
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const hex = resolveColor(c, 'var(--color-info-text)');
    const base: [number, number, number] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
    draw(ctx, parsed.tri, width, HEIGHT, angle.yaw, angle.pitch, base);
  }, [parsed, width, theme, angle]);

  const drag = React.useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  if ('error' in parsed) return <DiagramFallback code={code} language={language} error={parsed.error} />;
  const triangles = parsed.tri.length / 9;
  const clampPitch = (p: number) => Math.max(-Math.PI / 2, Math.min(Math.PI / 2 + 0.6, p));
  return (
    <div ref={box} className="h-md-diagram" data-kind="stl" data-ready>
      <canvas
        ref={cv}
        className="h-md-stl"
        style={{ width: '100%', height: HEIGHT }}
        role="img"
        aria-label={`3D model, ${triangles} triangles`}
        tabIndex={0}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, ...angle };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          setAngle({ yaw: d.yaw + (e.clientX - d.x) * 0.01, pitch: clampPitch(d.pitch + (e.clientY - d.y) * 0.01) });
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onDoubleClick={() => setAngle(START)}
        onKeyDown={(e) => {
          const step = 0.17;
          const next = e.key === 'ArrowLeft' ? { ...angle, yaw: angle.yaw - step } : e.key === 'ArrowRight' ? { ...angle, yaw: angle.yaw + step } : e.key === 'ArrowUp' ? { ...angle, pitch: clampPitch(angle.pitch - step) } : e.key === 'ArrowDown' ? { ...angle, pitch: clampPitch(angle.pitch + step) } : e.key === 'Home' ? START : null;
          if (next) {
            e.preventDefault();
            setAngle(next);
          }
        }}
      />
    </div>
  );
}
