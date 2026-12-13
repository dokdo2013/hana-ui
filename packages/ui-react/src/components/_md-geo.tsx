/* Hana UI React: ```geojson / ```topojson 지도(지연 로드). 타일 서버 없이 d3-geo로 SVG에 투영한다.
 * 넓은 지역은 Equal Earth, 좁은 지역은 메르카토르. simplestyle 속성(fill·stroke·marker-color …)을 따른다. */
import * as React from 'react';
import { geoArea, geoBounds, geoEqualEarth, geoGraticule, geoMercator, geoPath } from 'd3-geo';
import { feature as topoFeature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry, GeoJsonProperties } from 'geojson';
import { DiagramFallback, shortError, type MarkdownFenceProps } from './_md-diagram';

const W = 640;
const H = 360;
const PAD = 16;

type F = Feature<Geometry | null, GeoJsonProperties>;

function toFeatures(data: unknown, topo: boolean): F[] {
  if (!data || typeof data !== 'object') throw new Error('Not a GeoJSON object');
  const d = data as { type?: string; objects?: Record<string, unknown>; features?: F[]; geometries?: Geometry[] };
  if (topo || d.type === 'Topology') {
    if (d.type !== 'Topology' || !d.objects) throw new Error('Not a TopoJSON topology');
    return Object.values(d.objects).flatMap((o) => {
      const fc = topoFeature(d as never, o as never) as unknown as F | FeatureCollection;
      return 'features' in fc ? (fc.features as F[]) : [fc];
    });
  }
  switch (d.type) {
    case 'FeatureCollection':
      return d.features ?? [];
    case 'Feature':
      return [d as unknown as F];
    case 'GeometryCollection':
      return (d.geometries ?? []).map((g) => ({ type: 'Feature', properties: {}, geometry: g }));
    case 'Point':
    case 'MultiPoint':
    case 'LineString':
    case 'MultiLineString':
    case 'Polygon':
    case 'MultiPolygon':
      return [{ type: 'Feature', properties: {}, geometry: d as unknown as Geometry }];
    default:
      throw new Error(`Unknown GeoJSON type: ${String(d.type)}`);
  }
}

/** RFC 7946(반시계) 고리를 d3-geo가 바라는 구면(시계) 방향으로 */
function rewind(g: Geometry | null): Geometry | null {
  if (!g) return g;
  const fix = (rings: number[][][]) => (geoArea({ type: 'Polygon', coordinates: rings }) > 2 * Math.PI ? rings.map((r) => [...r].reverse()) : rings);
  if (g.type === 'Polygon') return { ...g, coordinates: fix(g.coordinates) };
  if (g.type === 'MultiPolygon') return { ...g, coordinates: g.coordinates.map(fix) };
  if (g.type === 'GeometryCollection') return { ...g, geometries: g.geometries.map((x) => rewind(x) as Geometry) };
  return g;
}

/** 1·2·5 × 10^n 중 v에 가까운 눈금 */
function niceStep(v: number): number {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / p;
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
}

const okColor = (v: unknown) => typeof v === 'string' && typeof CSS !== 'undefined' && CSS.supports('color', v);
const okNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v);

export default function GeoMap({ code, language }: MarkdownFenceProps) {
  const result = React.useMemo(() => {
    try {
      const features = toFeatures(JSON.parse(code), language === 'topojson').map((f) => ({ ...f, geometry: rewind(f.geometry) }));
      if (!features.length) throw new Error('No features');
      const fc = { type: 'FeatureCollection', features } as FeatureCollection;
      let [[x0, y0], [x1, y1]] = geoBounds(fc);
      const span = (x1 < x0 ? x1 + 360 : x1) - x0;
      if (!(span > 1e-6) || !(y1 - y0 > 1e-6)) {
        x0 -= 0.05;
        x1 += 0.05;
        y0 -= 0.05;
        y1 += 0.05;
      }
      const box = { type: 'Feature', properties: {}, geometry: { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y1]] } } as F;
      const wide = span > 60;
      const projection = (wide ? geoEqualEarth() : geoMercator()).fitExtent(
        [
          [PAD, PAD],
          [W - PAD, H - PAD],
        ],
        span > 1e-6 && y1 - y0 > 1e-6 ? fc : (box as never),
      );
      const path = geoPath(projection).pointRadius(4.5);
      // 격자: 넓은 지도는 지구 전체, 좁은 지도는 보이는 둘레만(전체를 잘게 그리면 문자열이 터진다)
      const dy = Math.max(y1 - y0, 1e-3);
      const dx = Math.max(span, 1e-3);
      const d = Math.max(dx, dy);
      const step = wide ? 15 : niceStep(d / 6);
      const grid = wide
        ? geoGraticule().step([step, step])
        : geoGraticule()
            .extent([
              [x0 - d, Math.max(-89.9, y0 - d)],
              [x0 + dx + d, Math.min(89.9, y1 + d)],
            ])
            .step([step, step]);
      return { features, path, graticule: path(grid()) ?? '', sphere: wide ? path({ type: 'Sphere' }) ?? '' : '' };
    } catch (e) {
      return { error: shortError(e) };
    }
  }, [code, language]);

  if ('error' in result) return <DiagramFallback code={code} language={language} error={result.error} />;
  const { features, path, graticule, sphere } = result;
  return (
    <div className="h-md-diagram" data-kind="geo" data-ready>
      <svg className="h-md-geo" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Map, ${features.length} ${features.length === 1 ? 'feature' : 'features'}`}>
        <rect className="h-md-geo-bg" width={W} height={H} />
        {sphere ? <path className="h-md-geo-sphere" d={sphere} /> : null}
        <path className="h-md-geo-grid" d={graticule} />
        {features.map((f, i) => {
          const d = path(f as never);
          if (!d) return null;
          const p = (f.properties ?? {}) as Record<string, unknown>;
          const kind = f.geometry?.type.replace('Multi', '') ?? 'Point';
          const style: React.CSSProperties = {};
          if (okColor(p.fill)) style.fill = p.fill as string;
          if (okColor(p.stroke)) style.stroke = p.stroke as string;
          if (okColor(p['marker-color']) && kind === 'Point') style.fill = p['marker-color'] as string;
          if (okNum(p['stroke-width'])) style.strokeWidth = p['stroke-width'] as number;
          if (okNum(p['fill-opacity'])) style.fillOpacity = p['fill-opacity'] as number;
          if (okNum(p['stroke-opacity'])) style.strokeOpacity = p['stroke-opacity'] as number;
          const name = [p.name, p.title, p.NAME].find((x) => typeof x === 'string' || typeof x === 'number');
          return (
            <path key={i} className="h-md-geo-feature" data-geom={kind.toLowerCase()} d={d} style={style}>
              {name != null ? <title>{String(name)}</title> : null}
            </path>
          );
        })}
      </svg>
    </div>
  );
}
