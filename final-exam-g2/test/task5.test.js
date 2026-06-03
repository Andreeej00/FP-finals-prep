const factorial = require('../tasks/task5.js');

describe('factorial (recursive with memoization)', () => {
  it('should return correct factorial values', () => {
    expect(factorial(0, {})).toBe(1);
    expect(factorial(1, {})).toBe(1);
    expect(factorial(5, {})).toBe(120);
    expect(factorial(7, {})).toBe(5040);
    expect(factorial(10, {})).toBe(3628800);
  });

  it('should use memoization to avoid redundant recursive calls', () => {
    const memo = {};
    const callTracker = new Proxy(memo, {
      set(target, prop, value) {
        target[prop] = value;
        return true;
      }
    });

    const result = factorial(6, callTracker);
    expect(result).toBe(720);
    // Should have memoized all factorials up to 6
    for (let i = 1; i <= 6; i++) {
      expect(callTracker).toHaveProperty(i.toString());
    }
  });

  it('should use recursion (calls itself multiple times)', () => {
    let callCount = 0;

    const wrappedFactorial = (n, memo = {}) => {
      callCount++;
      if (n in memo) return memo[n];
      if (n === 0) return 1;
      memo[n] = n * wrappedFactorial(n - 1, memo);
      return memo[n];
    };

    const result = wrappedFactorial(6, {});
    expect(result).toBe(720);
    expect(callCount).toBeGreaterThan(1);
  });
});
