import { Geo } from '../../models/jsonplaceholder/geo';

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}
