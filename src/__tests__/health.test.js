import { getHealthStatus } from '../health.js';

describe('getHealthStatus', () => {
  test('должен возвращать "healthy" когда здоровье > 50', () => {
    const character = { name: 'Маг', health: 90 };
    expect(getHealthStatus(character)).toBe('healthy');
  });

  test('должен возвращать "healthy" когда здоровье = 51', () => {
    const character = { name: 'Маг', health: 51 };
    expect(getHealthStatus(character)).toBe('healthy');
  });

  test('должен возвращать "wounded" когда здоровье = 50', () => {
    const character = { name: 'Маг', health: 50 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('должен возвращать "wounded" когда здоровье = 15', () => {
    const character = { name: 'Маг', health: 15 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('должен возвращать "wounded" когда здоровье между 15 и 50', () => {
    const character = { name: 'Маг', health: 30 };
    expect(getHealthStatus(character)).toBe('wounded');
  });

  test('должен возвращать "critical" когда здоровье = 14', () => {
    const character = { name: 'Маг', health: 14 };
    expect(getHealthStatus(character)).toBe('critical');
  });

  test('должен возвращать "critical" когда здоровье < 15', () => {
    const character = { name: 'Маг', health: 10 };
    expect(getHealthStatus(character)).toBe('critical');
  });

  test('должен возвращать "critical" когда здоровье = 0', () => {
    const character = { name: 'Маг', health: 0 };
    expect(getHealthStatus(character)).toBe('critical');
  });
});