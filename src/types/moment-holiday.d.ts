import 'moment';

declare module 'moment' {
  interface Moment {
    isHoliday(country?: string): boolean;
    holiday(): string | null;
  }
}
