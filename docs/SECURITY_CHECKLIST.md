# Security Checklist

## HTTP headers
- [ ] `X-Frame-Options: DENY` set globally (`next.config.js`) to prevent clickjacking.
- [ ] `X-Content-Type-Options: nosniff` set globally to prevent MIME-sniffing attacks.
- [ ] `Referrer-Policy` restricts what leaks to third-party origins on outbound links.
- [ ] `Permissions-Policy` disables browser features the app doesn't use (camera, mic, geolocation).
- [ ] A Content-Security-Policy is added before production launch, scoped to
      the app's actual script/style/image sources (deferred here since it's
      highly deployment-specific).

## Input handling
- [ ] No use of `dangerouslySetInnerHTML` without sanitization; React's
      default JSX escaping is relied on everywhere else.
- [ ] Any user-supplied content rendered in the DOM goes through React's
      normal text interpolation (`{value}`), never raw HTML injection.

## Dependencies
- [ ] `npm audit` run regularly; no known-critical vulnerabilities in production dependencies.
- [ ] Dependencies pinned to specific versions in `package.json` rather than open ranges
      for anything security-sensitive.

## Secrets
- [ ] No API keys/secrets committed to the repo; `.env*.local` is gitignored.
- [ ] Server-only modules (e.g. `lib/i18n/getDictionary.ts`) use the `server-only`
      package so they physically cannot be bundled into client JS.

## Links
- [ ] External links use `rel="noopener noreferrer"` alongside `target="_blank"`
      to prevent the new page from getting a reference back to `window.opener`.

## Verification
- [ ] `npm audit` — zero high/critical findings.
- [ ] Manually confirm response headers in browser devtools Network tab after `npm run build && npm start`.
