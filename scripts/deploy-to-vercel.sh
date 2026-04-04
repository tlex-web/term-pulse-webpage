#!/bin/bash
# TermPulse Webpage - Vercel Deployment Script
# Run this script interactively to deploy the page to Vercel.
#
# Prerequisites:
#   1. Vercel CLI installed: npm i -g vercel
#   2. Logged in to Vercel: vercel login
#   3. GitHub repository has a remote configured
#   4. Web3Forms access key obtained from https://web3forms.com/
#
# Usage: bash scripts/deploy-to-vercel.sh

set -e

echo "=== TermPulse Webpage - Vercel Deployment ==="
echo ""

# Step 1: Verify build
echo "[1/5] Verifying production build..."
npm run build
echo "Build successful."
echo ""

# Step 2: Link and deploy to Vercel
echo "[2/5] Deploying to Vercel (preview)..."
echo "If this is your first deployment, follow the prompts to link the project."
vercel --yes
echo ""

# Step 3: Deploy to production
echo "[3/5] Deploying to production..."
vercel --prod
echo ""

# Step 4: Configure Web3Forms environment variable
echo "[4/5] Configuring Web3Forms API key..."
echo "You will be prompted to enter your Web3Forms access key."
echo "Get one free at: https://web3forms.com/"
vercel env add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY production
echo ""

# Step 5: Connect GitHub for auto-deploy
echo "[5/5] Connecting GitHub repository for automatic deploys..."
vercel git connect
echo ""

# Final: Redeploy with env var active
echo "Redeploying with environment variable active..."
vercel --prod
echo ""

echo "=== Deployment Complete ==="
echo ""
echo "Next steps:"
echo "  1. Visit the deployment URL shown above"
echo "  2. Run Lighthouse audit (Mobile) - target: 90+ Performance, Accessibility, SEO"
echo "  3. Test OG preview at https://www.opengraph.xyz/"
echo ""
echo "Optional - Custom domain:"
echo "  Recommended TLDs: termpulse.app, termpulse.dev, gettermpulse.com"
echo "  After purchasing: vercel domains add <your-domain>"
