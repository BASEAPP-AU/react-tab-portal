export default {
  setupFilesAfterEnv: ['@testing-library/jest-dom'],
  testEnvironment: 'jsdom',
  moduleDirectories: ['node_modules', '<rootDir>'],
  testMatch: ['**/src/**/*.test.(ts|tsx)'],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': ['ts-jest'],
  },
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
};
