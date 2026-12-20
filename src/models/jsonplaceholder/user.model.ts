import { Address } from '../../models/jsonplaceholder/address';
import { Company } from '../../models/jsonplaceholder/company';

export interface UserPayload {
  id?: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}