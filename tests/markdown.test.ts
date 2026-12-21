import { describe, expect, it } from "vitest";
import { renderReleaseNotes } from "../src/lib/markdown";
describe("upstream release notes", () => {
  it("removes executable HTML and unsafe links", () => {
    const html = renderReleaseNotes('<script>alert(1)</script> <img src=x onerror=alert(1)> <a href="javascript:alert(1)">bad</a>');
    expect(html).not.toMatch(/<script|<img|javascript:|onerror/);
  });
  it("resolves GitHub-relative links and keeps readable markup", () => {
    const html = renderReleaseNotes('<h1>Changes</h1><p><strong>Fixed</strong> <a href="/RefractMC/Refract_MC/issues/1">issue</a></p>');
    expect(html).toContain("<h2>Changes</h2>"); expect(html).toContain("<strong>Fixed</strong>");
    expect(html).toContain('href="https://github.com/RefractMC/Refract_MC/issues/1"');
  });
  it("does not retain credential-bearing or untrusted data URLs", () => {
    expect(renderReleaseNotes('<a href="https://user:pass@example.com/">x</a> <a href="data:text/html,test">y</a>')).not.toMatch(/href=/);
  });
  it("keeps GitHub's PR and contributor links without its hovercard attributes", () => {
    const html = renderReleaseNotes('<li>Fixed exit. (<a class="issue-link js-issue-link" data-hovercard-type="pull_request" ' +
      'href="https://github.com/RefractMC/Refract_MC/pull/248">#248</a>, <a class="user-mention notranslate" ' +
      'data-hovercard-url="/users/ShulhaOleh/hovercard" href="https://github.com/ShulhaOleh">@ShulhaOleh</a>)</li>');
    expect(html).toBe('<li>Fixed exit. (<a href="https://github.com/RefractMC/Refract_MC/pull/248" rel="noreferrer noopener">#248</a>, ' +
      '<a href="https://github.com/ShulhaOleh" rel="noreferrer noopener">@ShulhaOleh</a>)</li>');
  });
});
