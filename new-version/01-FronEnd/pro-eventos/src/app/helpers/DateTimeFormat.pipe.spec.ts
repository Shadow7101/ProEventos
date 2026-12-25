import { DateTimeFormatPipe } from './DateTimeFormat.pipe';

describe('DateTimeFormatPipe', () => {
  const pipe = new DateTimeFormatPipe();

  it('should format the date sent by the API', () => {
    expect(pipe.transform('25/12/2026 14:30:00')).toBe('25/12/2026 02:30 PM');
  });

  it('should format an ISO date', () => {
    expect(pipe.transform('2026-12-25T14:30:00')).toBe('25/12/2026 02:30 PM');
  });

  it('should not break on empty or unknown values', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform('sem data')).toBe('sem data');
  });
});
