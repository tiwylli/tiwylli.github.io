import { Delaunay, type Voronoi } from "d3-delaunay";

type Point = [number, number];

export interface VoronoiMesh {
  width: number;
  height: number;
  points: Float64Array;
  restingPoints: Float64Array;
  diagram: Voronoi<Point>;
  radius: number;
  maxDisplacement: number;
}

export interface MeshInfluence {
  x: number;
  y: number;
  ringRadius: number;
  reach: number;
  strength: number;
}

export interface MeshAppearance {
  palette: readonly string[];
  strokeColor: string;
}

const RELAXATION_PASSES = 12;
const SETTLE_DISTANCE = 0.04;

function seedPoints(
  count: number,
  width: number,
  height: number,
  seed: number,
) {
  const points = new Float64Array(count * 2);
  const rows = Math.min(
    count,
    Math.max(1, Math.round(Math.sqrt((count * height) / width))),
  );
  let randomState = seed;
  let offset = 0;

  function jitter() {
    randomState = (Math.imul(1664525, randomState) + 1013904223) >>> 0;

    return (randomState / 0x100000000 - 0.5) * 0.55;
  }

  for (let row = 0; row < rows; row++) {
    const columns =
      Math.floor(((row + 1) * count) / rows) - Math.floor((row * count) / rows);

    for (let column = 0; column < columns; column++) {
      points[offset++] = ((column + 0.5 + jitter()) / columns) * width;
      points[offset++] = ((row + 0.5 + jitter()) / rows) * height;
    }
  }

  return points;
}

function polygonCentroid(polygon: Point[]): Point | null {
  let area = 0;
  let x = 0;
  let y = 0;

  for (let i = 1; i < polygon.length; i++) {
    const [ax, ay] = polygon[i - 1];
    const [bx, by] = polygon[i];
    const cross = ax * by - bx * ay;

    area += cross;
    x += (ax + bx) * cross;
    y += (ay + by) * cross;
  }

  return area === 0 ? null : [x / (3 * area), y / (3 * area)];
}

export function createVoronoiMesh(
  count: number,
  width: number,
  height: number,
  seed: number,
): VoronoiMesh {
  const delaunay = new Delaunay<Point>(seedPoints(count, width, height, seed));
  const points = delaunay.points;
  const diagram = delaunay.voronoi([0, 0, width, height]);

  // The diagram uses the previous pass's triangulation and site coordinates
  // until all of the new centroids have been computed.
  const centroids = new Float64Array(points.length);

  for (let pass = 0; pass < RELAXATION_PASSES; pass++) {
    centroids.set(points);

    for (let site = 0; site < count; site++) {
      const polygon = diagram.cellPolygon(site);
      const centroid = polygon && polygonCentroid(polygon);

      if (centroid) centroids.set(centroid, site * 2);
    }

    points.set(centroids);
    diagram.update();
  }

  const spacing = Math.sqrt((width * height) / count);

  return {
    width,
    height,
    points,
    restingPoints: points.slice(),
    diagram,
    radius: Math.max(100, Math.min(185, spacing * 2.2)),
    maxDisplacement: Math.min(18, spacing * 0.24),
  };
}

export function moveVoronoiMesh(
  mesh: VoronoiMesh,
  influence: MeshInfluence | null,
  elapsed: number,
) {
  const { points, restingPoints, width, height, maxDisplacement } = mesh;
  const blend = 1 - Math.exp(-elapsed / 55);
  let isDeformed = false;

  for (let i = 0; i < points.length; i += 2) {
    const restX = restingPoints[i];
    const restY = restingPoints[i + 1];
    let targetX = restX;
    let targetY = restY;

    if (influence) {
      const dx = restX - influence.x;
      const dy = restY - influence.y;
      const distance = Math.hypot(dx, dy);
      const falloff = Math.max(
        0,
        1 - Math.abs(distance - influence.ringRadius) / influence.reach,
      );
      // The softened direction keeps a site near the center from jumping
      // across the pointer as the direction of the force changes.
      const scale =
        (maxDisplacement * influence.strength * falloff ** 2) /
        Math.max(distance, maxDisplacement);

      targetX = Math.max(0, Math.min(width, restX + dx * scale));
      targetY = Math.max(0, Math.min(height, restY + dy * scale));
    }

    const nextX = points[i] + (targetX - points[i]) * blend;
    const nextY = points[i + 1] + (targetY - points[i + 1]) * blend;

    points[i] = Math.abs(nextX - targetX) < SETTLE_DISTANCE ? targetX : nextX;
    points[i + 1] =
      Math.abs(nextY - targetY) < SETTLE_DISTANCE ? targetY : nextY;
    isDeformed ||= points[i] !== restX || points[i + 1] !== restY;
  }

  mesh.diagram.update();

  return isDeformed;
}

export function drawVoronoiMesh(
  context: CanvasRenderingContext2D,
  mesh: VoronoiMesh,
  { palette, strokeColor }: MeshAppearance,
) {
  const { diagram, points, width, height } = mesh;

  context.clearRect(0, 0, width, height);
  context.globalAlpha = 0.9;

  // Each palette color is painted once. Shared edges get their own single pass.
  for (let color = 0; color < palette.length; color++) {
    context.beginPath();

    for (let site = color; site < points.length / 2; site += palette.length) {
      diagram.renderCell(site, context);
    }

    context.fillStyle = palette[color];
    context.fill();
  }

  context.beginPath();
  diagram.render(context);
  context.strokeStyle = strokeColor;
  context.stroke();
}
