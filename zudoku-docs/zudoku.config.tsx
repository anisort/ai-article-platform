import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  basePath: "/ai-article-platform",
  site: {
    title: "AI Article Platform — Software Requirements Specification",
    logo: {
      src: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
      alt: "Zudoku",
      width: "130px",
    },
  },
  navigation: [
    {
      type: "category",
      label: "Software Requirements Specification",
      items: [
        "/srs/introduction",
        "/srs/overall-description",
        "/srs/functional-requirements",
        "/srs/external-interface-requirements",
        "/srs/non-functional-requirements",
        "/srs/data-requirements",
        "/srs/design-and-implementation-constraints",
        "/srs/verification-and-acceptance-criteria",
        "/srs/appendices",
      ],
    },
  ],
  redirects: [{ from: "/", to: "/srs/introduction" }],
};

export default config;

