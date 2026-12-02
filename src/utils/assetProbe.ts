export async function checkAssetAvailable(
  url: string,
  expectedMimePrefixes: string | string[],
): Promise<boolean> {
  if (!url.trim()) return false;
  const prefixes = Array.isArray(expectedMimePrefixes)
    ? expectedMimePrefixes
    : [expectedMimePrefixes];
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      cache: 'no-store',
    });
    if (!response.ok) return false;
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) return false;
    return (
      prefixes.some((prefix) => contentType.includes(prefix.toLowerCase())) ||
      contentType.includes('application/octet-stream')
    );
  } catch {
    return false;
  }
}
