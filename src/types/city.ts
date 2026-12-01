export type Continent =
  | 'Africa'
  | 'Antarctica'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'Australia'
  | 'South America';

export interface City {
  id: number;
  name: string;
  slug: string;
  country: string;
  continent: Continent;
  dailyCost: number;
  description: string;
}