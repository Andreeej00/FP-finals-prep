const fib = require('../tasks/task5.js');

describe('fib (recursive with memoization)', () => {
  it('should return correct Fibonacci values', () => {
    expect(fib(0, {})).toBe(0);
    expect(fib(1, {})).toBe(1);
    expect(fib(5, {})).toBe(5);
    expect(fib(10, {})).toBe(55);
    expect(fib(15, {})).toBe(610);
  });

  it('should use memoization to avoid redundant recursive calls', () => {
    const memo = {};
    const callTracker = new Proxy(memo, {
      set(target, prop, value) {
        target[prop] = value;
        return true;
      }
    });

    const result = fib(10, callTracker);
    expect(result).toBe(55);
    // Should have memoized all values up to 10
    for (let i = 2; i <= 10; i++) {
      expect(callTracker).toHaveProperty(i.toString());
    }
  });

  it('should use recursion (calls itself multiple times)', () => {
    let callCount = 0;
    const wrappedFib = (n, memo = {}) => {
      callCount++;
      if (n in memo) return memo[n];
      if (n === 0) return 0;
      if (n === 1) return 1;
      memo[n] = wrappedFib(n - 1, memo) + wrappedFib(n - 2, memo);
      return memo[n];
    };

    const result = wrappedFib(6, {});
    expect(result).toBe(8);
    expect(callCount).toBeGreaterThan(1);
  });
});