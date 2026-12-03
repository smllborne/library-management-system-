const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (
    !Number.isFinite(dueDate.getTime()) ||
    !Number.isFinite(returnDate.getTime())
  ) {
    throw new RangeError('Due date and return date must be valid dates.');
  }
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) {
    throw new RangeError('Fine rate must be a non-negative finite number.');
  }

  const lateMilliseconds = returnDate.getTime() - dueDate.getTime();
  if (lateMilliseconds <= 0) {
    return 0;
  }

  return Math.ceil(lateMilliseconds / MILLISECONDS_PER_DAY) * ratePerDay;
}
