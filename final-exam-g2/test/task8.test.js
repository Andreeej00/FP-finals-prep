const { Try } = require('../tasks/task8');

describe('Try Monad', () => {
  it('should return Right with value when function succeeds', () => {
    const result = Try.of(() => JSON.parse('{"x":1}'), 'Invalid JSON');
    expect(result.toString()).toBe('Right([object Object])');
    expect(result.value).toEqual({ x: 1 });
  });

  it('should return Left with error message when function throws', () => {
    const result = Try.of(() => JSON.parse('{x:1}'), 'Invalid JSON');
    expect(result.toString()).toBe('Left(Invalid JSON)');
  });

  it('should allow mapping over Right', () => {
    const result = Try.of(() => 10, 'Error').map(x => x * 2);
    expect(result.toString()).toBe('Right(20)');
  });

  it('should not apply map if Try is Left', () => {
    const result = Try.of(() => { throw new Error('fail'); }, 'Failure').map(x => x + 1);
    expect(result.toString()).toBe('Left(Failure)');
  });

  it('should preserve type across map chains', () => {
    const result = Try.of(() => 5, 'Oops')
      .map(x => x + 3)
      .map(x => `Val: ${x}`);
    
    expect(result.toString()).toBe('Right(Val: 8)');
  });
});