# CI/CD Platform Comparison: GitLab vs GitHub

Quick reference for understanding the differences between GitLab and GitHub CI/CD configurations.

## ✅ What's the Same

Both platforms use the **same Jest configuration** and generate **both coverage formats**:

```javascript
// jest.config.js (same for both)
coverageReporters: [
    "lcov",       // → GitHub (Codecov/Coveralls)
    "cobertura"   // → GitLab
]
```

**Your code doesn't change!** The CI/CD files just consume the coverage reports differently.

---

## 📊 Side-by-Side Comparison

| Feature | GitLab | GitHub |
|---------|--------|--------|
| **Config File** | `.gitlab-ci.yml` | `.github/workflows/ci.yml` |
| **Config Format** | YAML (GitLab CI syntax) | YAML (GitHub Actions syntax) |
| **Coverage Format** | Cobertura XML | LCOV |
| **Coverage File** | `coverage/cobertura-coverage.xml` | `coverage/lcov.info` |
| **Coverage Service** | Built-in | External (Codecov/Coveralls) |
| **Coverage Parsing** | Regex: `/Lines\s+:\s+(\d+\.?\d*)%/` | Upload action |
| **Coverage Display** | MR diff, project page, badges | PR comments, service dashboard |
| **Test Reports** | Native (JUnit format) | Actions summary |
| **Artifacts** | Built-in | Actions artifacts |
| **Caching** | `cache:` keyword | `actions/cache` |
| **Pipeline Trigger** | `on: [push, merge_request]` | `on: [push, pull_request]` |
| **Stages** | `stages:` (install, test, build) | `jobs:` (install, test, build) |
| **Dependencies** | `dependencies:` keyword | `needs:` keyword |
| **Secrets** | CI/CD Variables | Repository Secrets |
| **Badge URL** | `gitlab.com/.../badges/main/...` | `shields.io` or service badge |
| **Cost** | Free (public + 400 mins private) | Free (public + 2000 mins private) |

---

## 🔧 Configuration Syntax Differences

### Job Dependencies

**GitLab:**
```yaml
test:
  stage: test
  dependencies:
    - install
  script:
    - npm test
```

**GitHub:**
```yaml
test:
  needs: install
  runs-on: ubuntu-latest
  steps:
    - run: npm test
```

### Caching

**GitLab:**
```yaml
cache:
  key:
    files:
      - package-lock.json
  paths:
    - node_modules/
```

**GitHub:**
```yaml
- uses: actions/cache@v4
  with:
    path: node_modules
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
```

### Artifacts

**GitLab:**
```yaml
artifacts:
  paths:
    - coverage/
  reports:
    coverage_report:
      coverage_format: cobertura
      path: coverage/cobertura-coverage.xml
```

**GitHub:**
```yaml
- uses: actions/upload-artifact@v4
  with:
    name: coverage-report
    path: coverage/
```

### Coverage Reporting

**GitLab:**
```yaml
test:
  coverage: '/Lines\s+:\s+(\d+\.?\d*)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
```

**GitHub:**
```yaml
- uses: codecov/codecov-action@v4
  with:
    files: ./coverage/lcov.info

# OR

- uses: coverallsapp/github-action@v2
  with:
    path-to-lcov: ./coverage/lcov.info
```

---

## 🎯 Coverage Service Comparison

### GitLab (Built-in)

**Pros:**
- ✅ No external service needed
- ✅ Free forever
- ✅ Coverage in MR diffs (shows +/- per file)
- ✅ Coverage graph in repository
- ✅ Simple badge generation
- ✅ Fast (no upload to external service)

**Cons:**
- ❌ Basic visualization
- ❌ Only works on GitLab
- ❌ No sunburst charts or advanced features

**Setup:**
1. Configure regex in settings
2. Add `coverage:` keyword to job
3. Generate Cobertura XML
4. Done!

---

### Codecov (GitHub - Recommended)

**Pros:**
- ✅ Rich visualizations (sunburst, graphs, trends)
- ✅ Line-by-line coverage in PR diffs
- ✅ File tree view
- ✅ Commit-level coverage tracking
- ✅ Integration with many tools
- ✅ Free for open source

**Cons:**
- ❌ Requires signup
- ❌ Needs upload token
- ❌ Upload adds ~10s to pipeline
- ❌ External dependency

**Setup:**
1. Sign up at codecov.io
2. Add repository
3. Get upload token
4. Add to GitHub secrets
5. Use upload action

---

### Coveralls (GitHub - Alternative)

**Pros:**
- ✅ Simple and clean UI
- ✅ Coverage tracking over time
- ✅ PR comments
- ✅ No token needed (uses GITHUB_TOKEN)
- ✅ Free for open source

**Cons:**
- ❌ Fewer features than Codecov
- ❌ Basic visualizations
- ❌ Less popular

**Setup:**
1. Sign up at coveralls.io
2. Add repository
3. Use upload action
4. Done!

---

## 🚀 Which Should You Use?

### Use GitLab If:
- ✅ You prefer integrated CI/CD (no external services)
- ✅ You want MR diff coverage built-in
- ✅ You use GitLab as primary platform
- ✅ You want simplicity

### Use GitHub + Codecov If:
- ✅ You need advanced coverage visualizations
- ✅ You want sunburst charts
- ✅ You need detailed coverage analytics
- ✅ You use GitHub as primary platform

### Use GitHub + Coveralls If:
- ✅ You want simplicity on GitHub
- ✅ You don't want to manage tokens
- ✅ Basic coverage tracking is enough

### Use Both Platforms If:
- ✅ You want maximum visibility
- ✅ You mirror repositories
- ✅ Different teams use different platforms
- ✅ You want redundancy

---

## 📈 Coverage Visualization Examples

### GitLab
```
Merge Request #123
Coverage: 85.3% (+2.1%)

Files changed (3):
  src/utils/dateFormatters.ts    95.2% (+5.2%)  ✅
  src/hooks/useDateSelection.ts  78.5% (-1.0%)  ⚠️
  src/DelorieDate.tsx            82.1% (±0.0%)  ➖
```

### Codecov
```
📊 Coverage Report
Lines: 85.3% (+2.1%)

📈 Coverage Graph:
[Beautiful graph showing trends over time]

🎯 Sunburst Chart:
[Interactive chart showing coverage by file/folder]

📝 File Changes:
dateFormatters.ts: 95.2% ████████▓░ (+5.2%)
useDateSelection.ts: 78.5% ███████▓░░ (-1.0%)
```

### Coveralls
```
Coverage: 85.3%
Change: +2.1%

Files Coverage (3):
✓ dateFormatters.ts    95.2%
⚠ useDateSelection.ts  78.5%
• DelorieDate.tsx      82.1%
```

---

## 💰 Cost Comparison

| Platform | Public Repos | Private Repos |
|----------|--------------|---------------|
| **GitLab** | Free unlimited | Free 400 CI/CD minutes/month |
| **GitHub** | Free unlimited | Free 2000 CI/CD minutes/month |
| **Codecov** | Free | $10/month (Pro) |
| **Coveralls** | Free | $20/month (Pro) |

**For this project (open source):**
- GitLab: ✅ Free
- GitHub: ✅ Free
- Codecov: ✅ Free
- Coveralls: ✅ Free

---

## 🔄 Migration Between Platforms

### GitLab → GitHub
1. ✅ Coverage files already compatible (LCOV generated)
2. ✅ Create `.github/workflows/ci.yml`
3. ✅ Set up Codecov or Coveralls
4. ✅ Push to GitHub

### GitHub → GitLab
1. ✅ Coverage files already compatible (Cobertura generated)
2. ✅ Create `.gitlab-ci.yml`
3. ✅ Configure coverage regex
4. ✅ Push to GitLab

### Use Both
1. ✅ Keep both config files
2. ✅ Push to both remotes
3. ✅ Both pipelines run independently
4. ✅ Show badges from both platforms

---

## 📝 Badge Examples

### GitLab Badges
```markdown
[![Pipeline](https://gitlab.com/namespace/project/badges/main/pipeline.svg)](https://gitlab.com/namespace/project/-/commits/main)
[![Coverage](https://gitlab.com/namespace/project/badges/main/coverage.svg)](https://gitlab.com/namespace/project)
```

### GitHub + Codecov Badges
```markdown
[![Tests](https://github.com/user/repo/actions/workflows/ci.yml/badge.svg)](https://github.com/user/repo/actions)
[![codecov](https://codecov.io/gh/user/repo/branch/main/graph/badge.svg)](https://codecov.io/gh/user/repo)
```

### GitHub + Coveralls Badges
```markdown
[![Tests](https://github.com/user/repo/actions/workflows/ci.yml/badge.svg)](https://github.com/user/repo/actions)
[![Coverage](https://coveralls.io/repos/github/user/repo/badge.svg?branch=main)](https://coveralls.io/github/user/repo?branch=main)
```

---

## ✅ Summary

**Both platforms work great!** The choice depends on:

1. **Where your code lives** - Use the platform's native CI/CD
2. **What features you need** - Codecov for advanced, GitLab for integrated
3. **Cost** - All free for open source
4. **Complexity** - GitLab simpler (no external service)

**Best practice:** Configure both (already done!), choose which to showcase prominently.

---

**Files in this project:**
- ✅ `.gitlab-ci.yml` - GitLab ready to go
- ✅ `.github/workflows/ci.yml` - GitHub ready to go
- ✅ `jest.config.js` - Generates both formats
- ✅ `setup-ci.sh` - Helper script
- ✅ `DUAL_PLATFORM_CI.md` - Detailed setup guide
- ✅ This comparison document

**You're ready for both platforms!** 🎉
