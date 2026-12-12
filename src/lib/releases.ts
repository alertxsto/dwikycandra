// Latest GitHub release version per repo, cached for an hour.
// shortcut: unauthenticated calls share GitHub's 60/h limit, so set GITHUB_TOKEN on Vercel if lookups start failing; the static version in projects.tsx is the fallback.
export async function getLatestVersions(repos: string[]): Promise<Record<string, string>> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const out: Record<string, string> = {};
  await Promise.all(
    repos.map(async (repo) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
          headers,
          next: { revalidate: 3600 },
        });
        if (!res.ok) return;
        const tag = (await res.json()).tag_name;
        if (typeof tag === "string") out[repo] = tag.replace(/^v/, "");
      } catch {
        // keep the static fallback
      }
    }),
  );
  return out;
}
