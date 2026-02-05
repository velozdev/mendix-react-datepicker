module.exports = {
    preset: "ts-jest",
    testEnvironment: "jsdom",
    roots: ["<rootDir>/src"],
    testMatch: [
        "**/__tests__/**/*.+(ts|tsx|js)",
        "**/?(*.)+(spec|test).+(ts|tsx|js)"
    ],
    testPathIgnorePatterns: [
        "/node_modules/",
        "/src/__tests__/setup.ts",
        "/src/__tests__/DelorieDate.spec.tsx"  // Skip old enzyme tests (cheerio issue)
    ],
    transform: {
        "^.+\\.(ts|tsx)$": ["ts-jest", {
            tsconfig: {
                jsx: "react-jsx",
                esModuleInterop: true,
                allowSyntheticDefaultImports: true
            }
        }]
    },
    moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
    collectCoverage: true,
    collectCoverageFrom: [
        "src/**/*.{ts,tsx}",
        "!src/**/*.d.ts",
        "!src/**/__tests__/**",
        "!src/**/*.spec.{ts,tsx}",
        "!src/**/*.test.{ts,tsx}",
        "!src/DelorieDate.editorConfig.ts",
        "!src/DelorieDate.editorPreview.tsx",
        "!src/package.xml"
    ],
    coverageDirectory: "coverage",
    coverageReporters: [
        "text",
        "text-summary",
        "html",
        "lcov",
        "cobertura"
    ],
    coverageThreshold: {
        global: {
            branches: 30,    // Start low, increase as tests are added
            functions: 40,
            lines: 25,
            statements: 30
        },
        // High thresholds for utilities (already well tested)
        "./src/utils/**/*.ts": {
            branches: 75,
            functions: 100,
            lines: 80,
            statements: 85
        }
    },
    setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.ts"],
    moduleNameMapper: {
        "\\.(css|less|scss|sass)$": "identity-obj-proxy",
        "^react-datepicker$": "<rootDir>/node_modules/react-datepicker"
    },
    testTimeout: 10000
};
