import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/lib/sanity/schemas";
import { structure } from "./src/lib/sanity/structure";

export default defineConfig({
  projectId: "x4bx5xmh",
  dataset: "production",
  title: "Psychedelic Safari",
  basePath: "/studio",
  schema: {
    types: schemaTypes,
  },
  plugins: [structureTool({ structure })],
});
