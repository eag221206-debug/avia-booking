export enum UserRole {
  User = 'user',
  Admin = 'admin'
}

export enum SeatClass {
  Economy = 'Эконом',
  Business = 'Бизнес'
}

export type FlightFilter = {
  from?: string;
  to?: string;
  date?: string;
  maxPrice?: number;
};

export function sortByField<T>(items: T[], field: keyof T, ascending: boolean = true): T[] {
  return [...items].sort((a, b) => {
    if (a[field] < b[field]) return ascending ? -1 : 1;
    if (a[field] > b[field]) return ascending ? 1 : -1;
    return 0;
  });
}
