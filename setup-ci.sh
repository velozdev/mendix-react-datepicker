#!/bin/bash

# CI/CD Setup Helper Script for Delorie-Dates
# Helps configure both GitLab and GitHub remotes

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║       Delorie-Dates Dual Platform CI/CD Setup             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${RED}✗${NC} Git repository not initialized"
    echo "  Run: git init"
    exit 1
fi

echo -e "${GREEN}✓${NC} Git repository detected"
echo ""

# Function to add remote
add_remote() {
    local platform=$1
    local remote_name=$2
    local current_url=$(git remote get-url $remote_name 2>/dev/null || echo "")
    
    if [ -n "$current_url" ]; then
        echo -e "${YELLOW}!${NC} $platform remote '$remote_name' already exists:"
        echo "  $current_url"
        read -p "  Override? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            return
        fi
        git remote remove $remote_name
    fi
    
    echo -e "${BLUE}→${NC} Enter $platform repository URL:"
    echo "  Example: git@$2.com:namespace/delorie-dates.git"
    read -p "  URL: " repo_url
    
    if [ -n "$repo_url" ]; then
        git remote add $remote_name $repo_url
        echo -e "${GREEN}✓${NC} Added $platform remote: $remote_url"
    fi
}

# GitLab Setup
echo "═══════════════════════════════════════════════════════════"
echo "  GitLab Configuration"
echo "═══════════════════════════════════════════════════════════"
read -p "Configure GitLab? (Y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Nn]$ ]]; then
    add_remote "GitLab" "gitlab"
    
    echo ""
    echo -e "${BLUE}Next steps for GitLab:${NC}"
    echo "  1. Push: git push gitlab main"
    echo "  2. Go to: Settings > CI/CD > General pipelines"
    echo "  3. Set coverage regex: /Lines\\s+:\\s+(\\d+\\.?\\d*)%/"
    echo "  4. Add badge to README (see DUAL_PLATFORM_CI.md)"
fi

echo ""

# GitHub Setup
echo "═══════════════════════════════════════════════════════════"
echo "  GitHub Configuration"
echo "═══════════════════════════════════════════════════════════"
read -p "Configure GitHub? (Y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Nn]$ ]]; then
    add_remote "GitHub" "github"
    
    echo ""
    echo -e "${BLUE}Choose coverage service:${NC}"
    echo "  1) Codecov (recommended - rich visualizations)"
    echo "  2) Coveralls (simpler, no token needed)"
    echo "  3) Both"
    read -p "  Choice (1/2/3): " -n 1 -r
    echo
    
    case $REPLY in
        1)
            echo -e "${BLUE}Codecov setup:${NC}"
            echo "  1. Visit: https://codecov.io"
            echo "  2. Sign in with GitHub"
            echo "  3. Add your repository"
            echo "  4. Copy upload token"
            echo "  5. Go to: GitHub Settings > Secrets > Actions"
            echo "  6. Add secret: CODECOV_TOKEN = <your-token>"
            ;;
        2)
            echo -e "${BLUE}Coveralls setup:${NC}"
            echo "  1. Visit: https://coveralls.io"
            echo "  2. Sign in with GitHub"
            echo "  3. Add your repository"
            echo "  4. No token needed (uses GITHUB_TOKEN)"
            ;;
        3)
            echo -e "${BLUE}Both services setup:${NC}"
            echo "  Follow steps for both Codecov and Coveralls above"
            ;;
    esac
    
    echo ""
    echo -e "${BLUE}Next steps for GitHub:${NC}"
    echo "  1. Push: git push github main"
    echo "  2. Set up coverage service (see above)"
    echo "  3. Add badge to README (see DUAL_PLATFORM_CI.md)"
fi

echo ""

# Push to both
echo "═══════════════════════════════════════════════════════════"
echo "  Push Configuration"
echo "═══════════════════════════════════════════════════════════"

gitlab_exists=$(git remote get-url gitlab 2>/dev/null || echo "")
github_exists=$(git remote get-url github 2>/dev/null || echo "")

if [ -n "$gitlab_exists" ] && [ -n "$github_exists" ]; then
    echo -e "${BLUE}→${NC} Configure 'origin' to push to both GitLab and GitHub?"
    echo "  This allows: git push origin main (pushes to both)"
    read -p "  Configure? (y/N): " -n 1 -r
    echo
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        # Remove origin if exists
        git remote remove origin 2>/dev/null || true
        
        # Add origin as gitlab
        git remote add origin $gitlab_exists
        
        # Add github as second push URL
        git remote set-url --add --push origin $gitlab_exists
        git remote set-url --add --push origin $github_exists
        
        echo -e "${GREEN}✓${NC} Configured! 'git push origin main' now pushes to both"
    fi
fi

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "  Summary"
echo "═══════════════════════════════════════════════════════════"

# Show remotes
echo ""
echo -e "${BLUE}Configured remotes:${NC}"
git remote -v

echo ""
echo -e "${GREEN}✓${NC} Setup complete!"
echo ""
echo -e "${BLUE}Documentation:${NC}"
echo "  • DUAL_PLATFORM_CI.md - Detailed dual platform guide"
echo "  • GITLAB_SETUP.md - GitLab-specific setup"
echo "  • COVERAGE.md - Coverage configuration"
echo "  • .gitlab-ci.yml - GitLab pipeline"
echo "  • .github/workflows/ci.yml - GitHub Actions"
echo ""
echo -e "${BLUE}Quick commands:${NC}"
echo "  git push gitlab main    - Push to GitLab"
echo "  git push github main    - Push to GitHub"
if [ -n "$gitlab_exists" ] && [ -n "$github_exists" ]; then
    echo "  git push origin main    - Push to both (if configured)"
fi
echo "  npm test                - Run tests"
echo "  npm run test:coverage   - Run with coverage"
echo ""
echo "Happy coding! 🚀"
