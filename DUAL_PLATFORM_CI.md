# Dual Platform CI/CD Setup

This repository supports **both GitLab and GitHub** for CI/CD and coverage reporting.

## Platform Comparison

| Feature | GitLab | GitHub |
|---------|--------|--------|
| **CI/CD Config** | `.gitlab-ci.yml` | `.github/workflows/ci.yml` |
| **Coverage Format** | Cobertura XML | LCOV |
| **Coverage Display** | Built-in | Codecov / Coveralls |
| **Badge** | GitLab badges | Shields.io / Codecov |
| **Test Reports** | Native | Actions artifacts |

---

## GitLab Setup

### Configuration File
`.gitlab-ci.yml` is already configured with:
- ✅ Coverage collection (Cobertura format)
- ✅ Coverage regex: `/Lines\s+:\s+(\d+\.?\d*)%/`
- ✅ Pipeline stages: install → lint → test → build → release
- ✅ Artifacts: Coverage reports, build output

### Setup Steps

1. **Push to GitLab:**
   ```bash
   git remote add gitlab git@gitlab.com:YOUR-NAMESPACE/delorie-dates.git
   git push gitlab main
   ```

2. **Configure Coverage Parsing:**
   - Go to **Settings > CI/CD > General pipelines**
   - Set **Test coverage parsing:** `/Lines\s+:\s+(\d+\.?\d*)%/`

3. **Add Badges to README:**
   ```markdown
   [![GitLab Coverage](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/badges/main/coverage.svg)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/-/commits/main)
   [![GitLab Pipeline](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/badges/main/pipeline.svg)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/-/commits/main)
   ```

---

## GitHub Setup

### Configuration File
`.github/workflows/ci.yml` includes:
- ✅ Coverage upload to Codecov
- ✅ Coverage upload to Coveralls
- ✅ PR coverage comments
- ✅ Workflow for: push, pull_request, release

### Setup Steps

1. **Push to GitHub:**
   ```bash
   git remote add github git@github.com:YOUR-USERNAME/delorie-dates.git
   git push github main
   ```

2. **Enable Codecov (Option A - Recommended):**
   - Go to [codecov.io](https://codecov.io)
   - Sign in with GitHub
   - Add your repository
   - Copy the upload token
   - Add to GitHub Secrets: **Settings > Secrets and variables > Actions**
   - Create secret: `CODECOV_TOKEN` = `<your-token>`

3. **Enable Coveralls (Option B - Alternative):**
   - Go to [coveralls.io](https://coveralls.io)
   - Sign in with GitHub
   - Add your repository
   - No token needed (uses `GITHUB_TOKEN` automatically)

4. **Add Badges to README:**

   **With Codecov:**
   ```markdown
   [![codecov](https://codecov.io/gh/YOUR-USERNAME/delorie-dates/branch/main/graph/badge.svg)](https://codecov.io/gh/YOUR-USERNAME/delorie-dates)
   [![Tests](https://github.com/YOUR-USERNAME/delorie-dates/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR-USERNAME/delorie-dates/actions)
   ```

   **With Coveralls:**
   ```markdown
   [![Coverage Status](https://coveralls.io/repos/github/YOUR-USERNAME/delorie-dates/badge.svg?branch=main)](https://coveralls.io/github/YOUR-USERNAME/delorie-dates?branch=main)
   [![Tests](https://github.com/YOUR-USERNAME/delorie-dates/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR-USERNAME/delorie-dates/actions)
   ```

---

## Coverage Formats Generated

The project generates **both formats** to support both platforms:

### jest.config.js
```javascript
coverageReporters: [
    "text",           // Console output
    "text-summary",   // Summary
    "html",           // HTML report
    "lcov",           // ✅ For GitHub (Codecov/Coveralls)
    "cobertura"       // ✅ For GitLab
]
```

**Output files:**
- `coverage/lcov.info` → Used by GitHub (Codecov, Coveralls)
- `coverage/cobertura-coverage.xml` → Used by GitLab
- `coverage/index.html` → View locally in browser

---

## Recommended README Badges

### For Both Platforms

```markdown
# Delorie-Dates

<!-- GitLab -->
[![GitLab Pipeline](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/badges/main/pipeline.svg)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/-/commits/main)
[![GitLab Coverage](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/badges/main/coverage.svg)](https://gitlab.com/YOUR-NAMESPACE/delorie-dates/-/commits/main)

<!-- GitHub -->
[![GitHub Tests](https://github.com/YOUR-USERNAME/delorie-dates/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR-USERNAME/delorie-dates/actions)
[![codecov](https://codecov.io/gh/YOUR-USERNAME/delorie-dates/branch/main/graph/badge.svg)](https://codecov.io/gh/YOUR-USERNAME/delorie-dates)

<!-- License -->
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)
```

---

## Key Differences

### GitLab
- **Built-in coverage visualization** - No external service needed
- **Coverage appears in MR diffs** - Shows coverage changes
- **Cobertura XML format** - Standard for GitLab
- **Regex extraction** - Parses coverage from test output
- **Native test reports** - Integrated in UI

### GitHub
- **External coverage service required** - Codecov or Coveralls
- **PR comments** - Via GitHub Actions
- **LCOV format** - Standard for GitHub/Codecov
- **Rich visualizations** - Codecov provides graphs
- **Sunburst charts** - Codecov feature for file coverage

---

## Workflow Comparison

### GitLab Pipeline
```yaml
stages:
  - install
  - lint
  - test     # Coverage extracted here
  - build
  - release
```

### GitHub Actions
```yaml
jobs:
  install
  lint
  test       # Coverage uploaded to Codecov/Coveralls
  build
  release
```

**Both pipelines:**
- Run on push and pull/merge requests
- Generate coverage reports
- Upload artifacts
- Fail if tests fail

---

## Local Development (Same for Both)

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# View HTML report
open coverage/index.html
```

---

## Coverage Service Features

### Codecov (Recommended for GitHub)
- ✅ Line-by-line coverage in PR diffs
- ✅ Coverage graphs and trends
- ✅ Sunburst visualization
- ✅ File tree view
- ✅ Commit coverage tracking
- ✅ Free for open source
- ❌ Requires signup and token

### Coveralls (Alternative for GitHub)
- ✅ Coverage tracking over time
- ✅ PR comments
- ✅ Simple badge generation
- ✅ Free for open source
- ✅ No token needed (uses GITHUB_TOKEN)
- ❌ Fewer visualization features

### GitLab Coverage (Built-in)
- ✅ No external service needed
- ✅ Coverage in MR diffs
- ✅ Coverage graph in repository
- ✅ Coverage badge
- ✅ Completely free
- ❌ Only works on GitLab

---

## Mirroring Between GitLab and GitHub

### Option 1: Push to Both

```bash
# Add both remotes
git remote add gitlab git@gitlab.com:YOUR-NAMESPACE/delorie-dates.git
git remote add github git@github.com:YOUR-USERNAME/delorie-dates.git

# Push to both
git push gitlab main
git push github main

# Or push to both at once
git remote set-url --add --push origin git@gitlab.com:YOUR-NAMESPACE/delorie-dates.git
git remote set-url --add --push origin git@github.com:YOUR-USERNAME/delorie-dates.git
git push origin main  # Pushes to both!
```

### Option 2: GitLab Mirror to GitHub

GitLab can automatically mirror to GitHub:

1. Go to **Settings > Repository > Mirroring repositories**
2. Add GitHub repository URL
3. Enter GitHub personal access token
4. Enable "Mirror repository"

**Both CI/CD pipelines will run automatically!**

---

## Troubleshooting

### Coverage Not Showing on GitHub

**Check:**
1. ✅ Codecov/Coveralls token configured
2. ✅ `coverage/lcov.info` generated
3. ✅ Workflow has permissions to write comments
4. ✅ Action completed successfully

**Fix:**
```bash
# Verify LCOV is generated
npm run test:coverage
ls -la coverage/lcov.info  # Should exist
```

### Coverage Not Showing on GitLab

**Check:**
1. ✅ Coverage regex configured in settings
2. ✅ `coverage/cobertura-coverage.xml` generated
3. ✅ Test job has `coverage:` keyword
4. ✅ Artifacts uploaded

**Fix:**
- Verify regex: `/Lines\s+:\s+(\d+\.?\d*)%/`
- Check job logs for coverage output

---

## Files Created for Dual Support

```
.gitlab-ci.yml                    # GitLab CI/CD
.github/workflows/ci.yml          # GitHub Actions
jest.config.js                    # Generates both LCOV and Cobertura
DUAL_PLATFORM_CI.md              # This file
COVERAGE.md                       # Detailed coverage docs
GITLAB_SETUP.md                   # GitLab-specific setup
```

---

## Next Steps

1. ✅ Choose your primary platform (GitLab or GitHub)
2. ✅ Follow setup steps for that platform
3. ✅ Optionally set up the second platform
4. ✅ Add badges to README
5. ✅ Push and watch pipelines run!

---

**Status:** ✅ Configured for both GitLab and GitHub  
**Coverage Formats:** LCOV + Cobertura  
**Test Count:** 62 passing  
**Utilities Coverage:** 86%
