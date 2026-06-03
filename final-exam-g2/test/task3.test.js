const curry2f = require('../tasks/task3.js');

describe('curry2f', () => {
  const announce = (who, action) => `${who} is ${action}`;
  const curriedAnnounce = curry2f(announce);

  it('should return a function when the first argument is applied', () => {
    const step1 = curriedAnnounce('Anna');
    expect(typeof step1).toBe('function');
  });

  it('should return correct result when both arguments are applied one by one', () => {
    const annaAnnounce = curriedAnnounce('Anna');
    expect(annaAnnounce('teaching')).toBe('Anna is teaching');

    const johnAnnounce = curriedAnnounce('John');
    expect(johnAnnounce('running')).toBe('John is running');
  });

  it('should allow reusing the curried function with different arguments', () => {
    const greet = curry2f((greeting, name) => `${greeting}, ${name}!`);
    const sayHello = greet('Hello');
    const sayHi = greet('Hi');

    expect(sayHello('Naida')).toBe('Hello, Naida!');
    expect(sayHi('Armin')).toBe('Hi, Armin!');
  });
});