module.exports = {
  testEnvironment: '<rootDir>/tests/config/environment.cjs',

  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },

  testMatch: [
    '<rootDir>/tests/**/*.test.js',
    '<rootDir>/tests/**/*.test.jsx',
  ],

  setupFilesAfterEnv: [
    '<rootDir>/tests/config/setup.js',
  ],

  transform: {
    '^.+\\.(js|jsx|mjs)$': 'babel-jest',
  },

  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|@bundled-es-modules|@open-draft|until-async|rettime|strict-event-emitter|headers-polyfill|outvariant|is-node-process)/)',
  ],

  moduleNameMapper: {
    '\\.css$': '<rootDir>/tests/config/styleMock.cjs',
  },

  clearMocks: true,
  restoreMocks: true,

  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
  ],

  coverageDirectory: 'coverage',

  coverageReporters: [
    'text',
    'text-summary',
    'html',
    'lcov',
  ],

  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90,
    },
  },

  verbose: true,
}
