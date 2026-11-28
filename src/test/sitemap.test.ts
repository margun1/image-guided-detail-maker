import { describe, expect, it } from "vitest";
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("public sitemap", () => {
  it("includes public pages while excluding server endpoints and private subtrees", () => {
    const root = createRootRoute({ staticData: { sitemap: false } });
    const home = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
    const endpoint = createRoute({ getParentRoute: () => root, path: "/sitemap.xml", staticData: { sitemap: false } });
    const privateLayout = createRoute({ getParentRoute: () => root, path: "/private", staticData: { sitemap: "exclude-subtree" } });
    const privatePage = createRoute({ getParentRoute: () => privateLayout, path: "/report", staticData: { sitemap: true } });
    const router = createRouter({ routeTree: root.addChildren([home, endpoint, privateLayout.addChildren([privatePage])]) });
    expect(sitemapStaticPaths(router)).toEqual(["/"]);
  });

  it("uses the published origin without inventing modification timestamps", () => {
    const xml = sitemapXML("https://image-guided-detail-maker.lovable.app", [{ path: "/" }, { path: "/" }]);
    expect(xml.match(/<loc>/g)).toHaveLength(1);
    expect(xml).toContain("<loc>https://image-guided-detail-maker.lovable.app/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects external URLs and unsafe paths", () => {
    for (const path of ["https://example.com/", "//example.com/", "/../private", "/?secret=1"]) {
      expect(() => sitemapXML("https://image-guided-detail-maker.lovable.app", [{ path }])).toThrow("Invalid sitemap path");
    }
  });
});