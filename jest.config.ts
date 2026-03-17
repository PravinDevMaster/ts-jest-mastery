import type {Config} from "jest";

const config: Config = {
    preset: 'ts-jest', // Use ts-jest transformer
    testEnvironment: "node", // Run in node, not browser
    roots: ['<rootDir>/tests'],
    testMatch: ['**/*.test.ts', "**/*.spec.ts"],
    verbose: true, // show each test name
    collectCoverage: false,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov']
};

export default config;