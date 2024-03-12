import getHealthStatus from '../index.js';

test('should return healthy for health > 50', () => {
  const character = { name: 'Маг', health: 90 };
  expect(getHealthStatus(character)).toBe('healthy');
});

test('should return wounded for health between 15 and 50', () => {
  const character = { name: 'Маг', health: 50 };
  expect(getHealthStatus(character)).toBe('wounded');

  const character2 = { name: 'Маг', health: 30 };
  expect(getHealthStatus(character2)).toBe('wounded');

  const character3 = { name: 'Маг', health: 15 };
  expect(getHealthStatus(character3)).toBe('wounded');
});

test('should return critical for health < 15', () => {
  const character = { name: 'Маг', health: 14 };
  expect(getHealthStatus(character)).toBe('critical');

  const character2 = { name: 'Маг', health: 0 };
  expect(getHealthStatus(character2)).toBe('critical');
});
