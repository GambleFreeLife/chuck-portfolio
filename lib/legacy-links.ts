// The homepage used to hold everything. Old links to its sections still have to land in the right place.
const moved = new Set(["pricing", "results", "faq", "founding", "videos"]);
const renamed = new Map([["soup-spoon", "work"]]);

/** Where an old homepage section lives now, or null when it is still on the homepage. */
export function movedSection(hash: string, search = ""): string | null {
  const id = hash.replace(/^#/, "");
  if (moved.has(id)) return `/websites${search}#${id === "founding" ? "pricing" : id === "videos" ? "more-work" : id}`;
  return renamed.has(id) ? `#${renamed.get(id)}` : null;
}
