const formatGreeting = require('../tasks/task4.js');

describe('formatGreeting', () => {
  it('should trim whitespace, capitalize, and add "Hello, "', () => {
    expect(formatGreeting('   alice  ')).toBe('Hello, Alice');
    expect(formatGreeting('bob')).toBe('Hello, Bob');
    expect(formatGreeting('   CHARLIE')).toBe('Hello, Charlie');
  });

  it('should handle empty string input', () => {
    expect(formatGreeting('   ')).toBe('Hello, ');
  });

  it('should handle single-letter names', () => {
    expect(formatGreeting('   a')).toBe('Hello, A');
    expect(formatGreeting('B')).toBe('Hello, B');
  });

  it('should lowercase all letters except the first one', () => {
    expect(formatGreeting('dAVID')).toBe('Hello, David');
    expect(formatGreeting('  eLiZaBeTh  ')).toBe('Hello, Elizabeth');
  });
});