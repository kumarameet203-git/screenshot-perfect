// The Nobita picture must be a file the project bundles itself. A Lovable-only
// asset path (/__l5e/...) resolves inside the Lovable preview but 404s on a
// GitHub/Vercel deployment, so it must never reach the pages that show him.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import nobita from "@/assets/nobita-adventure.png";

const ROUTES = ["src/routes/index.tsx", "src/routes/about.tsx"];

describe("Nobita hero image", () => {
  it("is served from a file the build bundles, not a Lovable-only asset path", () => {
    expect(typeof nobita).toBe("string");
    expect(nobita).toMatch(/\.png$/);
    expect(nobita).not.toContain("__l5e");
  });

  it.each(ROUTES)("loads the picture through the bundled file in %s", (route) => {
    const source = readFileSync(route, "utf8");

    expect(source).toContain('import nobita from "@/assets/nobita-adventure.png";');
    expect(source).not.toContain(".asset.json");
    expect(source).not.toContain("__l5e");
  });
});
