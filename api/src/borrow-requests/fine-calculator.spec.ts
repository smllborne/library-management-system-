import { calculateFine } from './fine-calculator.js';

describe('calculateFine', () => {
  it('returns no fine on time and charges for each late day', () => {
    const dueDate = new Date('2026-01-10T12:00:00.000Z');

    expect(calculateFine(dueDate, dueDate, 1)).toBe(0);
    expect(
      calculateFine(
        dueDate,
        new Date('2026-01-12T12:00:00.000Z'),
        1,
      ),
    ).toBe(2);
  });
});
