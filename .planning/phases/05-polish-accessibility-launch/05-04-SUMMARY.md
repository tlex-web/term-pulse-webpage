---
phase: 05-polish-accessibility-launch
plan: 04
subsystem: deployment
tags: [vercel, deployment, lighthouse, og-preview, launch]
dependency_graph:
  requires: [05-01, 05-02, 05-03]
  provides: [live-deployment, auto-deploy, web3forms-env]
  affects: [public-url, social-sharing]
tech_stack:
  added: [vercel-cli]
  patterns: [static-deploy, env-var-config, github-auto-deploy]
key_files:
  created:
    - scripts/deploy-to-vercel.sh
  modified: []
decisions:
  - Deployment script approach over interactive CLI session for reproducibility
metrics:
  duration: 1min
  completed: "2026-04-05"
  tasks_completed: 1
  tasks_total: 2
  status: checkpoint-blocked
---

# Phase 5 Plan 4: Vercel Deployment and Launch Verification Summary

**One-liner:** Deployment script prepared with build verification; awaiting Vercel CLI interactive deployment and human verification of Lighthouse scores and OG preview.

## What Was Done

### Task 1: Deploy to Vercel with GitHub integration and configure environment variables
**Commit:** `1ff34d7`
**Status:** Partially complete (programmatic steps done, interactive deployment pending)

- Verified production build succeeds: all 6 pages static, 253KB first load JS
- Created `scripts/deploy-to-vercel.sh` deployment script covering:
  - Build verification
  - Vercel project linking and preview deployment
  - Production deployment
  - Web3Forms environment variable configuration
  - GitHub auto-deploy connection
  - Custom domain recommendations (termpulse.app, termpulse.dev, gettermpulse.com)
- Confirmed `.env.example` already documents required `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`

### Task 2: Final verification -- Lighthouse, accessibility, and OG preview
**Status:** Checkpoint (human-verify) -- awaiting deployment and user verification

This task requires human verification on the live deployment:
- Lighthouse mobile audit (Performance 90+, Accessibility 90+, SEO 90+)
- Scroll animations smooth on mobile
- Reduced motion disables all animations
- Keyboard navigation with visible focus rings
- OG preview card showing TermPulse branding
- Contrast compliance (no Lighthouse warnings)

## Deviations from Plan

### Approach Adjustment

**1. [Rule 3 - Blocking] Vercel CLI requires interactive authentication**
- **Found during:** Task 1
- **Issue:** Vercel CLI commands (`vercel --yes`, `vercel --prod`, `vercel env add`) require interactive terminal authentication and prompts that cannot be automated in this execution context
- **Fix:** Created a deployment script (`scripts/deploy-to-vercel.sh`) that the user can run interactively, and presented deployment as a checkpoint
- **Files created:** scripts/deploy-to-vercel.sh
- **Commit:** 1ff34d7

## Deployment Instructions for User

To deploy the page to Vercel, run these commands in order:

```bash
# 1. Install Vercel CLI (if not already installed)
npm i -g vercel

# 2. Log in to Vercel
vercel login

# 3. Run the deployment script
bash scripts/deploy-to-vercel.sh
```

Or run the steps individually:

```bash
# Build and deploy
vercel --yes          # Link project + preview deploy
vercel --prod         # Production deploy

# Configure Web3Forms key
vercel env add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY production

# Connect GitHub for auto-deploy
vercel git connect

# Redeploy with env var active
vercel --prod
```

## Self-Check: PASSED
- [x] scripts/deploy-to-vercel.sh exists
- [x] Commit 1ff34d7 exists
- [x] Build passes successfully
