const { freezeAndPrepend } = require('../tasks/task6.js');

describe('freezeAndPrepend (curried and frozen)', () => {
  it('should prepend the value at the beginning', () => {
    const prepend0 = freezeAndPrepend(0);
    expect(prepend0([1, 2, 3])).toEqual([0, 1, 2, 3]);
  });

  it('should not modify the original array', () => {
    const original = [1, 2, 3];
    const prepend5 = freezeAndPrepend(5);
    const newArr = prepend5(original);

    expect(original).toEqual([1, 2, 3]);
    expect(newArr).toEqual([5, 1, 2, 3]);
    expect(original).not.toBe(newArr);
  });

  it('should return a frozen array', () => {
    const result = freezeAndPrepend(10)([7, 8, 9]);
    expect(Object.isFrozen(result)).toBe(true);
  });

  it('should work with empty arrays', () => {
    const result = freezeAndPrepend(1)([]);
    expect(result).toEqual([1]);
    expect(Object.isFrozen(result)).toBe(true);
  });

  it('should be curried (accept value first, then array)', () => {
    const prependHello = freezeAndPrepend('hello');
    expect(typeof prependHello).toBe('function');
    expect(prependHello(['world'])).toEqual(['hello', 'world']);
  });
});