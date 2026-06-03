const { safeDivide } = require('../tasks/task8');

describe('safeDivide', () => {
  it('should return Right when dividing by a non-zero number', () => {
    const result = safeDivide(10, 2);
    expect(result.toString()).toBe('Right(5)');
  });

  it('should return Left when dividing by zero', () => {
    const result = safeDivide(10, 0);
    expect(result.toString()).toBe('Left(Cannot divide by zero)');
  });

  it('should allow chaining with map on Right', () => {
    const result = safeDivide(20, 4).map(x => x + 1);
    expect(result.toString()).toBe('Right(6)');
  });

  it('should skip map when result is Left', () => {
    const result = safeDivide(8, 0).map(x => x * 2);
    expect(result.toString()).toBe('Left(Cannot divide by zero)');
  });

  it('should return fractional results when needed', () => {
    const result = safeDivide(7, 2);
    expect(result.toString()).toBe('Right(3.5)');
  });
});