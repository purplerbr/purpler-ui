/** https with no userinfo, or a root-relative path; no backslash, whitespace or `//` prefix. */
const SAFE_URL = /^(?:https:\/\/[^\s\\/?#@]+(?:[/?#][^\s\\]*)?|\/(?![/\\])[^\s\\]*)$/;
const SAFE_PREVIEW =
  /^(?:blob:https?:\/\/[^\s\\]+|data:image\/(?:png|jpe?g|gif|webp|avif|svg\+xml)[;,]\S*)$/;
const CANDIDATE = /^(\S+)(?:\s+(\d+w|\d+(?:\.\d+)?x))?$/;

/** The URL when it is safe for an `href`, otherwise `undefined`. */
export function safeUrl(url: string | undefined): string | undefined {
  return url !== undefined && SAFE_URL.test(url) ? url : undefined;
}

/** Like `safeUrl`, plus the `blob:` and `data:image/` previews of the dashboard, for `<img src>`. */
export function safeImageSrc(url: string | undefined): string | undefined {
  return url !== undefined && (SAFE_URL.test(url) || SAFE_PREVIEW.test(url)) ? url : undefined;
}

/** A srcset candidate URL: also free of commas, which would end the candidate early. */
export function safeSrcSetUrl(url: string | undefined): string | undefined {
  return url?.includes(',') ? undefined : safeUrl(url);
}

/** Keeps the candidates of a ready-made srcset whose URL is safe; `undefined` when none is. */
export function safeSrcSet(srcSet: string | undefined): string | undefined {
  if (srcSet === undefined) return undefined;
  const kept = srcSet.split(',').flatMap((raw) => {
    const [, url, descriptor] = CANDIDATE.exec(raw.trim()) ?? [];
    const safe = safeSrcSetUrl(url);
    return safe ? [descriptor ? `${safe} ${descriptor}` : safe] : [];
  });
  return kept.length > 0 ? kept.join(', ') : undefined;
}
