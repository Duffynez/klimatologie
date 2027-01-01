import vinext from "vinext";
import { defineConfig } from "vite";
import { tieTextPlugin } from "./scripts/tie-text.mjs";
export default defineConfig({
  plugins: [tieTextPlugin(), vinext()],
});
