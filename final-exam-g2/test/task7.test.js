const { formatLog } = require('../tasks/task7');

describe('formatLog', () => {
  it('should format log using plain text strategy', () => {
    const plainText = (lvl, msg) => `[${lvl.toUpperCase()}] ${msg}`;
    const result = formatLog(plainText, 'info', 'Server started');
    expect(result).toBe('[INFO] Server started');
  });

  it('should format log using JSON strategy', () => {
    const jsonStrategy = (lvl, msg) => JSON.stringify({ level: lvl, message: msg });
    const result = formatLog(jsonStrategy, 'error', 'Something went wrong');
    expect(result).toBe(JSON.stringify({ level: 'error', message: 'Something went wrong' }));
  });

  it('should allow custom formatting strategy', () => {
    const timestamped = (lvl, msg) => `${Date.now()} | ${lvl} | ${msg}`;
    const output = formatLog(timestamped, 'warn', 'Check memory usage');
    expect(typeof output).toBe('string');
    expect(output.includes('warn')).toBe(true);
    expect(output.includes('Check memory usage')).toBe(true);
  });
});