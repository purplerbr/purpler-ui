/** Only https or root-relative paths: no scheme such as `javascript:` or `data:`, no whitespace. */
const SAFE_URL = /^(?:https:\/\/|\/(?!\/))\S+$/;

/** The URL itself when it is safe to put in an `href` or `src`, otherwise `undefined`. */
export function safeUrl(url: string | undefined): string | undefined {
  return url !== undefined && SAFE_URL.test(url) ? url : undefined;
}

/** A srcset candidate URL: also free of commas, which would end the candidate early. */
export function safeSrcSetUrl(url: string | undefined): string | undefined {
  return url?.includes(',') ? undefined : safeUrl(url);
}
