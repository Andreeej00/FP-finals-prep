const { operate } = require('../tasks/task7.js');

describe('operate (strategy pattern)', () => {
  it('should return the sum of two numbers using a sum strategy', () => {
    const result = operate((x, y) => x + y, 2, 3);
    expect(result).toBe(5);
  });

  it('should return the product of two numbers using a multiply strategy', () => {
    const result = operate((x, y) => x * y, 2, 3);
    expect(result).toBe(6);
  });

  it('should return the difference using a subtract strategy', () => {
    const result = operate((x, y) => x - y, 10, 4);
    expect(result).toBe(6);
  });

  it('should return the division result using a divide strategy', () => {
    const result = operate((x, y) => x / y, 10, 2);
    expect(result).toBe(5);
  });

  it('should support custom strategy (max)', () => {
    const maxStrategy = (a, b) => (a > b ? a : b);
    const result = operate(maxStrategy, 7, 12);
    expect(result).toBe(12);
  });

  it('should handle negative numbers correctly', () => {
    const result = operate((x, y) => x + y, -4, -6);
    expect(result).toBe(-10);
  });
});