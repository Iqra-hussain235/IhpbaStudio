export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Server-side fetch for a CMS section. Returns null on any failure so callers
// can fall back to bundled default content.
export async function fetchSection(section) {
  try {
    const res = await fetch(`${API_URL}/content/${section}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? json.data : null;
  } catch {
    return null;
  }
}

export async function fetchAllSections() {
  const res = await fetch(`${API_URL}/content`, {
    headers: { Authorization: `Bearer ${process.env.ADMIN_TOKEN || ''}` },
    cache: 'no-store',
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.success ? json.sections : null;
}
