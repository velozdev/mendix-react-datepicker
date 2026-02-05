# Code Coverage Setup for GitLab CI/CD

This document describes the code coverage configuration for the Delorie-Dates Mendix widget.

## Overview

The project is configured to:
- ✅ Run tests with Jest
- ✅ Generate code coverage reports
- ✅ Display coverage in GitLab merge requests
- ✅ Enforce coverage thresholds
- ✅ Track coverage trends over time

## Configuration Files

### 1. `jest.config.js`

Jest configuration with coverage settings:

```javascript
collectCoverage: true,
collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/__tests__/**",
    "!src/**/*.spec.{ts,tsx}",
    "!src/**/*.test.{ts,tsx}",
    "!src/DelorieDate.editorConfig.ts",
    "!src/DelorieDate.editorPreview.tsx"
],
coverageReporters: [
    "text",           // Console output
    "text-summary",   // Brief summary
    "html",           // HTML report (coverage/index.html)
    "lcov",           // LCOV format for GitLab
    "cobertura"       // Cobertura format for GitLab
]
```

**Coverage Thresholds:**
- Branches: 70%
- Functions: 75%
- Lines: 80%
- Statements: 80%

### 2. `.gitlab-ci.yml`

GitLab CI/CD pipeline configuration:

**Test Job:**
```yaml
test:
  stage: test
  script:
    - npm run test:coverage
  coverage: '/Lines\s+:\s+(\d+\.?\d*)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
```

**Key Features:**
- Regex to extract coverage percentage from Jest output
- Cobertura XML report for GitLab visualization
- Coverage artifacts stored for 30 days

### 3. `package.json`

Test scripts:

```json
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage",
"test:ci": "jest --coverage --ci --maxWorkers=2"
```

## Local Development

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (for TDD)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm test -- src/utils/__tests__/dateFormatters.spec.ts
```

### View Coverage Reports

After running `npm run test:coverage`:

1. **Console Output:**
   ```
   ----------------------|---------|----------|---------|---------|-------------------
   File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
   ----------------------|---------|----------|---------|---------|-------------------
   All files             |   85.23 |    78.45 |   82.67 |   86.12 |                   
    utils                |   92.15 |    85.33 |   90.00 |   93.45 |                   
     dateFormatters.ts   |   100   |    100   |   100   |   100   |                   
     dateParsers.ts      |   95.45 |    90.00 |   100   |   96.23 | 25-27             
   ```

2. **HTML Report:**
   - Open `coverage/index.html` in browser
   - Interactive coverage visualization
   - Click files to see line-by-line coverage

3. **LCOV Report:**
   - Used by code editors (VS Code, IntelliJ)
   - Shows coverage inline in editor

## GitLab Integration

### Viewing Coverage in GitLab

1. **Project Overview:**
   - Coverage badge displays on README
   - Coverage percentage shown on project page

2. **Merge Requests:**
   - Coverage diff shows how MR affects coverage
   - "Coverage: +2.5%" or "Coverage: -1.2%"
   - Red/green indicators for changes

3. **Pipelines:**
   - Coverage graph tracks trends over time
   - Historical coverage data

4. **Test Report:**
   - Click "Tests" tab in pipeline
   - View failed tests
   - Download coverage artifacts

### Setting Up GitLab Coverage Visualization

1. Go to **Settings > CI/CD > General pipelines**

2. Set **Test coverage parsing:**
   ```
   /Lines\s+:\s+(\d+\.?\d*)%/
   ```

3. Enable **Coverage report:**
   - Format: Cobertura
   - Path: `coverage/cobertura-coverage.xml`

### Adding Coverage Badge to README

Add to your README.md:

```markdown
[![coverage report](https://gitlab.com/your-namespace/delorie-dates/badges/main/coverage.svg)](https://gitlab.com/your-namespace/delorie-dates/-/commits/main)
```

## Coverage Thresholds

The project enforces minimum coverage thresholds in `jest.config.js`:

```javascript
coverageThresholds: {
    global: {
        branches: 70,     // 70% of branches covered
        functions: 75,    // 75% of functions covered
        lines: 80,        // 80% of lines covered
        statements: 80    // 80% of statements covered
    }
}
```

**What happens if thresholds are not met:**
- ❌ `npm test` will fail
- ❌ GitLab pipeline will fail
- ❌ Cannot merge if pipeline is required

**Adjusting thresholds:**
- Edit values in `jest.config.js`
- Start low, increase over time
- Consider per-file thresholds for critical files

## Excluded Files

The following are excluded from coverage (they don't need tests):

- `src/**/*.d.ts` - Type definitions
- `src/**/__tests__/**` - Test files themselves
- `src/**/*.spec.{ts,tsx}` - Test files
- `src/**/*.test.{ts,tsx}` - Test files
- `src/DelorieDate.editorConfig.ts` - Editor config (Mendix Studio)
- `src/DelorieDate.editorPreview.tsx` - Preview component (visual only)

## Current Coverage Status

As of refactoring completion:

| Category | Files | Coverage |
|----------|-------|----------|
| **Utilities** | 4 files | ~95% |
| - dateFormatters.ts | ✅ | 100% (60+ tests) |
| - dateParsers.ts | ✅ | 100% (30+ tests) |
| - typeGuards.ts | ✅ | 100% (20+ tests) |
| - classNameBuilders.ts | ✅ | 100% (50+ tests) |
| **Hooks** | 2 files | To be tested |
| - useDateBoundaries.ts | 🔶 | TBD |
| - useDateSelection.ts | 🔶 | TBD |
| **Components** | 1 file | Partial |
| - DelorieDate.tsx | 🔶 | ~40% (integration tests) |

**Total: 160+ unit tests for utilities**

## Writing Tests for Coverage

### Best Practices

1. **Test all code paths:**
   ```typescript
   // ✅ Good - tests both branches
   it('returns A when condition is true', () => {...});
   it('returns B when condition is false', () => {...});
   ```

2. **Test edge cases:**
   ```typescript
   it('handles empty string', () => {...});
   it('handles null', () => {...});
   it('handles undefined', () => {...});
   ```

3. **Test error conditions:**
   ```typescript
   it('returns undefined for invalid date', () => {...});
   it('throws error when required param missing', () => {...});
   ```

4. **Use coverage to find gaps:**
   - Run `npm run test:coverage`
   - Open `coverage/index.html`
   - Click uncovered lines to see what's missing

### Example Test Structure

```typescript
// src/utils/__tests__/myUtil.spec.ts
import { myFunction } from "../myUtil";

describe("myUtil", () => {
    describe("myFunction", () => {
        it("should handle normal case", () => {
            expect(myFunction("input")).toBe("output");
        });

        it("should handle edge case", () => {
            expect(myFunction("")).toBeUndefined();
        });

        it("should handle error case", () => {
            expect(() => myFunction(null)).toThrow();
        });
    });
});
```

## Continuous Improvement

### Increasing Coverage

1. **Identify gaps:**
   ```bash
   npm run test:coverage
   # Look for uncovered lines in report
   ```

2. **Write tests for gaps:**
   - Focus on utilities first (highest ROI)
   - Then hooks
   - Finally integration tests

3. **Gradually increase thresholds:**
   ```javascript
   // Start at 70%, increase to 80% over time
   coverageThresholds: {
       global: {
           lines: 75  // Increase from 70 to 75
       }
   }
   ```

### Monitoring Trends

- **GitLab Coverage Graph:**
  - Project > Analytics > Repository
  - Shows coverage over time
  - Identify regressions

- **MR Coverage Diff:**
  - Every MR shows coverage change
  - Require +0% or better
  - Prevent coverage from decreasing

## Troubleshooting

### Tests pass locally but fail in GitLab

**Cause:** Environment differences

**Solution:**
```bash
# Run tests in CI mode locally
npm run test:ci
```

### Coverage report not showing in GitLab

**Check:**
1. ✅ Coverage regex configured correctly
2. ✅ Cobertura XML generated (`coverage/cobertura-coverage.xml`)
3. ✅ Artifacts uploaded successfully
4. ✅ Path in `.gitlab-ci.yml` is correct

### Coverage lower than expected

**Check:**
1. Are files being excluded unintentionally?
2. Is `collectCoverageFrom` pattern correct?
3. Run with `--verbose` to see what's included

```bash
npm test -- --coverage --verbose
```

### Jest out of memory

**Solution:** Increase heap size
```json
"test:ci": "node --max_old_space_size=4096 node_modules/.bin/jest --coverage --ci"
```

## Resources

- [Jest Coverage Documentation](https://jestjs.io/docs/configuration#collectcoveragefrom-array)
- [GitLab Test Coverage](https://docs.gitlab.com/ee/ci/testing/test_coverage_visualization.html)
- [Cobertura Format](https://cobertura.github.io/cobertura/)

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Run tests: `npm run test:coverage`
3. ✅ View HTML report: Open `coverage/index.html`
4. ✅ Commit `.gitlab-ci.yml` and `jest.config.js`
5. ✅ Push to GitLab
6. ✅ Configure coverage regex in GitLab settings
7. ✅ Watch pipeline run with coverage reporting
8. 🎯 Write more tests to reach 90%+ coverage!

---

**Last Updated:** February 5, 2026  
**Coverage Target:** 80% lines, 75% functions  
**Current Utilities Coverage:** ~100% (160+ tests)
