import sortHeroesByHealth from '../index.js';

test('should sort heroes by health in descending order', () => {
  const heroes = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ];
  const expected = [
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 },
  ];
  expect(sortHeroesByHealth(heroes)).toEqual(expected);
});

test('should handle empty array', () => {
  expect(sortHeroesByHealth([])).toEqual([]);
});

test('should handle single hero', () => {
  const heroes = [{ name: 'герой', health: 50 }];
  expect(sortHeroesByHealth(heroes)).toEqual([{ name: 'герой', health: 50 }]);
});

test('should handle heroes with same health', () => {
  const heroes = [
    { name: 'a', health: 50 },
    { name: 'b', health: 50 },
  ];
  const result = sortHeroesByHealth(heroes);
  expect(result).toHaveLength(2);
  expect(result[0].health).toBe(50);
  expect(result[1].health).toBe(50);
});
