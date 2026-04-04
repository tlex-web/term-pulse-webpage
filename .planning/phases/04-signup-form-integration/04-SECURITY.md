---
phase: 04
slug: signup-form-integration
status: verified
threats_open: 0
asvs_level: 1
created: 2026-04-04
---

# Phase 04 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| Client form -> Web3Forms API | User-submitted form data crosses from browser to third-party service | Email, platform preference, interest text (low sensitivity) |
| Environment variable -> client bundle | NEXT_PUBLIC_ env var is embedded in client JS (public by design) | Web3Forms access key (routing token, not secret) |

---

## Threat Register

| Threat ID | Category | Component | Disposition | Mitigation | Status |
|-----------|----------|-----------|-------------|------------|--------|
| T-04-01 | Spoofing | Form submission | accept | Web3Forms access key is a routing key, not auth secret. Domain restriction available in dashboard. Low risk for pre-launch tester signup. | closed |
| T-04-02 | Tampering | Form input fields | mitigate | Zod schema validates email format and string types (`src/lib/schemas.ts`). React escapes all rendered output preventing XSS. zodResolver wired in `src/components/SignupSection.tsx`. | closed |
| T-04-03 | Denial of Service | Form endpoint spam | mitigate | Web3Forms honeypot field in `SignupSection.tsx` (hidden checkbox, tabIndex -1, aria-hidden). Free tier 250/month cap acts as natural rate limit. | closed |
| T-04-04 | Information Disclosure | NEXT_PUBLIC env var | accept | Web3Forms access key is designed to be public (embedded in client forms). Routes submissions to developer email — not a secret. | closed |
| T-04-05 | Elevation of Privilege | N/A | accept | No auth, no sessions, no protected resources on this landing page. | closed |

*Status: open · closed*
*Disposition: mitigate (implementation required) · accept (documented risk) · transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-01 | T-04-01 | Access key is a routing token, not an authentication secret. Abuse limited to spam submissions which are capped at 250/month by Web3Forms free tier. | gsd-secure-phase | 2026-04-04 |
| AR-02 | T-04-04 | NEXT_PUBLIC_ prefix is intentional Next.js pattern for client-side env vars. Key only routes form submissions to a developer inbox. | gsd-secure-phase | 2026-04-04 |
| AR-03 | T-04-05 | Landing page has no authentication, authorization, or protected resources. Elevation of privilege is not applicable. | gsd-secure-phase | 2026-04-04 |

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-04-04 | 5 | 5 | 0 | gsd-secure-phase |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-04-04
