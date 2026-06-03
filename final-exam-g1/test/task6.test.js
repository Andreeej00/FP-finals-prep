const { freezeAndAppend } = require('../tasks/task6.js');

describe('freezeAndAppend (curried and frozen)', () => {
  it('should append the value at the end', () => {
    const append4 = freezeAndAppend(4);
    expect(append4([1, 2, 3])).toEqual([1, 2, 3, 4]);
  });

  it('should not modify the original array', () => {
    const original = [1, 2, 3];
    const append5 = freezeAndAppend(5);
    const newArr = append5(original);

    expect(original).toEqual([1, 2, 3]);
    expect(newArr).toEqual([1, 2, 3, 5]);
    expect(original).not.toBe(newArr);
  });

  it('should return a frozen array', () => {
    const result = freezeAndAppend(10)([7, 8, 9]);
    expect(Object.isFrozen(result)).toBe(true);
  });

  it('should work with empty arrays', () => {
    const result = freezeAndAppend(1)([]);
    expect(result).toEqual([1]);
    expect(Object.isFrozen(result)).toBe(true);
  });

  it('should be curried (accept value first, then array)', () => {
    const appendHello = freezeAndAppend('hello');
    expect(typeof appendHello).toBe('function');
    expect(appendHello(['hi'])).toEqual(['hi', 'hello']);
  });
});