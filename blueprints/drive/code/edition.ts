type Version = { id: number; approval: "draft" | "approved" | "withdrawn" };

// Versions belong to one template. Load them under the caller's permissions.
export function approvedVersion(versions: Version[]) {
  return versions.reduce<number | undefined>((latest, version) =>
    version.approval === "approved" && (latest === undefined || version.id > latest)
      ? version.id : latest, undefined);
}

// Evaluate the full chain for one access path, including the root share.
// An empty or broken path cannot grant access.
type Share = { active: boolean; expiresAt: number | null; download: boolean };
export function canExport(chain: Share[], now: number) {
  return chain.length > 0 && chain.every(s =>
    s.active && s.download && (s.expiresAt === null || s.expiresAt > now));
}

export function exportSource(edition: "signed" | "snapshot" | "current", sealedHash?: string) {
  if (edition === "signed") {
    if (!sealedHash) throw new Error("Missing signed edition");
    return { source: "stored seal", expectedHash: sealedHash };
  }
  return { source: edition === "snapshot" ? "saved revision" : "current view" };
}
