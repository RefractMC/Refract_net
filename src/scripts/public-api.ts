import { GITHUB_API_URL } from "../data/github";
import { parseRelease } from "../data/project";

/** Anonymous browser requests only. */
export async function request(url: string): Promise<unknown> {
  const response = await fetch(url, { credentials: "omit", redirect: "error", signal: AbortSignal.timeout(8000), headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Public API unavailable (${response.status})`);
  return response.json();
}

export async function fetchLatestRelease() {
  const raw = await request(`${GITHUB_API_URL}/releases/latest`);
  const { release, complete } = parseRelease(raw);
  if (!release || release.prerelease || !complete) throw new Error("Invalid latest release");
  return release;
}
