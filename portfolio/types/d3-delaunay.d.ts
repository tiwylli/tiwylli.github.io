declare module "d3-delaunay" {
  type PathContext = Pick<
    CanvasRenderingContext2D,
    "moveTo" | "lineTo" | "closePath"
  >;

  export interface Voronoi<P> {
    cellPolygon(index: number): P[] | null;
    render(context: PathContext): void;
    renderCell(index: number, context: PathContext): void;
    update(): this;
  }

  export class Delaunay<P> {
    constructor(points: Float64Array);

    readonly points: Float64Array;
    voronoi(bounds: [number, number, number, number]): Voronoi<P>;
  }
}
