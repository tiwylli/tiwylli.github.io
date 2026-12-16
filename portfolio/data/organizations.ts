export type OrganizationImage = {
  src: string;
  darkBackground?: boolean;
  framing?: {
    scale: number;
    offsetYPercent?: number;
  };
};

export const organizationImages = {
  zebra: { src: "/organizations/zebra.png" },
  kyushu: { src: "/organizations/kyushu.ico" },
  "loto-quebec": { src: "/organizations/loto-quebec.png" },
  vokeso: { src: "/organizations/vokeso.png", darkBackground: true },
  ets: { src: "/organizations/ets.png", framing: { scale: 1.18 } },
  aeets: {
    src: "/organizations/aeets.png",
    framing: { scale: 1.5, offsetYPercent: 5 },
  },
  "saint-ephrem": {
    src: "/organizations/saint-ephrem.png",
    framing: { scale: 1 },
  },
} satisfies Record<string, OrganizationImage>;

export type OrganizationImageId = keyof typeof organizationImages;
