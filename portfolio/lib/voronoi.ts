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

const REFERENCE_AREA = 1440 * 900;
const BLOCK_SIZE = 8;
const SITES_PER_BLOCK = BLOCK_SIZE * BLOCK_SIZE;
const BLOCK_COORDINATES = SITES_PER_BLOCK * 2;
const EDGE_PADDING = 3;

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

// Place new sites first so the neighboring sites stay fixed during relaxation.
function relaxSites(
  points: Float64Array,
  count: number,
  width: number,
  height: number,
) {
  const diagram = new Delaunay<Point>(points).voronoi([0, 0, width, height]);
  const centroids = new Float64Array(count * 2);

  for (let pass = 0; pass < RELAXATION_PASSES; pass++) {
    centroids.set(points.subarray(0, centroids.length));

    for (let site = 0; site < count; site++) {
      const polygon = diagram.cellPolygon(site);
      const centroid = polygon && polygonCentroid(polygon);

      if (centroid) centroids.set(centroid, site * 2);
    }

    points.set(centroids);
    if (pass + 1 < RELAXATION_PASSES) diagram.update();
  }
}

export function createVoronoiField(numSites: number, seed: number) {
  const spacing = Math.sqrt(REFERENCE_AREA / numSites);
  const blockSize = spacing * BLOCK_SIZE;
  const blocks = new Map<string, Float64Array>();
  let randomState = seed;

  function random() {
    randomState = (Math.imul(1664525, randomState) + 1013904223) >>> 0;

    return randomState / 0x100000000;
  }

  function seedBlock(column: number, row: number) {
    const points = new Float64Array(BLOCK_COORDINATES);
    let offset = 0;

    for (let y = 0; y < BLOCK_SIZE; y++) {
      // Vary the palette phase between rows while keeping each site's index stable.
      const phase = Math.floor(random() * BLOCK_SIZE);

      for (let x = 0; x < BLOCK_SIZE; x++) {
        const cellX = column * BLOCK_SIZE + ((x + phase) % BLOCK_SIZE);
        const cellY = row * BLOCK_SIZE + y;

        points[offset++] = (cellX + 0.5 + (random() - 0.5) * 0.55) * spacing;
        points[offset++] = (cellY + 0.5 + (random() - 0.5) * 0.55) * spacing;
      }
    }

    return points;
  }

  function extendField(columns: number, rows: number) {
    const additions = new Map<string, Float64Array>();
    const neighbors = new Set<Float64Array>();

    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const key = `${column},${row}`;

        if (blocks.has(key)) continue;
        additions.set(key, seedBlock(column, row));

        for (let y = row - 1; y <= row + 1; y++) {
          for (let x = column - 1; x <= column + 1; x++) {
            const neighbor = blocks.get(`${x},${y}`);

            if (neighbor && x < columns && y < rows) neighbors.add(neighbor);
          }
        }
      }
    }

    if (!additions.size) return;

    const points = new Float64Array(
      (additions.size + neighbors.size) * BLOCK_COORDINATES,
    );
    let offset = 0;

    function append(block: Float64Array) {
      points.set(block, offset);
      offset += BLOCK_COORDINATES;
    }

    additions.forEach(append);
    neighbors.forEach(append);
    relaxSites(
      points,
      additions.size * SITES_PER_BLOCK,
      columns * blockSize,
      rows * blockSize,
    );
    offset = 0;
    additions.forEach((block, key) => {
      block.set(points.subarray(offset, offset + BLOCK_COORDINATES));
      blocks.set(key, block);
      offset += BLOCK_COORDINATES;
    });
  }

  return function meshForViewport(
    width: number,
    height: number,
    current: VoronoiMesh | null,
  ): VoronoiMesh {
    // Keep the outer boundary beyond the viewport so newly added sites can
    // only change polygons that were already offscreen.
    const columns = Math.ceil((width / spacing + EDGE_PADDING) / BLOCK_SIZE);
    const rows = Math.ceil((height / spacing + EDGE_PADDING) / BLOCK_SIZE);
    const meshWidth = columns * blockSize;
    const meshHeight = rows * blockSize;

    if (current?.width === meshWidth && current.height === meshHeight)
      return current;

    extendField(columns, rows);

    const restingPoints = new Float64Array(rows * columns * BLOCK_COORDINATES);

    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const block = blocks.get(`${column},${row}`)!;

        restingPoints.set(block, (row * columns + column) * BLOCK_COORDINATES);
      }
    }

    // Preserve any in-flight hover or ripple in the part of the field we kept.
    const points = restingPoints.slice();

    if (current) {
      const oldColumns = Math.round(current.width / blockSize);
      const oldRows = Math.round(current.height / blockSize);
      const rowLength = Math.min(columns, oldColumns) * BLOCK_COORDINATES;

      for (let row = 0; row < Math.min(rows, oldRows); row++) {
        const offset = row * oldColumns * BLOCK_COORDINATES;

        points.set(
          current.points.subarray(offset, offset + rowLength),
          row * columns * BLOCK_COORDINATES,
        );
      }
    }

    // A single diagram across every block keeps shared edges continuous.
    const diagram = new Delaunay<Point>(points).voronoi([
      0,
      0,
      meshWidth,
      meshHeight,
    ]);

    return {
      width: meshWidth,
      height: meshHeight,
      points,
      restingPoints,
      diagram,
      radius: Math.max(100, Math.min(185, spacing * 2.2)),
      maxDisplacement: Math.min(18, spacing * 0.24),
    };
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

    for (let start = 0; start < points.length / 2; start += SITES_PER_BLOCK) {
      for (let i = color; i < SITES_PER_BLOCK; i += palette.length) {
        diagram.renderCell(start + i, context);
      }
    }

    context.fillStyle = palette[color];
    context.fill();
  }

  context.beginPath();
  diagram.render(context);
  context.strokeStyle = strokeColor;
  context.stroke();
}
