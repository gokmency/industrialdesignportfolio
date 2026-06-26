import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const ignoreBuildOutput = {
  ignores: [".next/**", "out/**", "public/**", "tmp/**"],
};

const config = [ignoreBuildOutput, ...nextVitals, ...nextTs];

export default config;
