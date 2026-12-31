import { describe, it, expect, afterAll } from "vitest";
import { startApp, fixtureDir, type E2EContext } from "./harness.js";

describe("astro", () => {
  let ctx: E2EContext;

  afterAll(async () => {
    await ctx?.cleanup();
  });

  it("serves through the proxy", async () => {
    ctx = await startApp({
      name: "astro-test",
      // Astro 7 daemonizes "astro dev" when it detects an AI agent, which would
      // detach it from portless. --ignore-lock keeps it in the foreground.
      command: ["astro", "dev", "--ignore-lock"],
      cwd: fixtureDir("astro-app"),
      proxyPort: 19005,
      // Astro 7 skips its dev request handler when VITEST is set.
      env: { VITEST: "" },
    });
    const res = await fetch(ctx.proxyUrl);
    expect(res.status).toBe(200);
    const body = await res.text();
    expect(body).toContain("hello from astro");
  });
});
