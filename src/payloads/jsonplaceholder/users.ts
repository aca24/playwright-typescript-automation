import { Utils } from '../../utils/Utils';
import { UserPayload } from '../../models/jsonplaceholder/user.model';

export class UserPayloads {
  static getRandomUser(): UserPayload {
    return {
      name: `Name - ${Utils.generateRandomString(5)} ${Utils.generateRandomString(6)}`,
      username: `Username - ${Utils.generateRandomString(5)}`,
      email: `${Utils.generateRandomEmail()}`,
      address: {
        street: `Street - ${Utils.generateRandomString(5)}`,
        suite: `Suite - ${Utils.generateRandomString(5)}`,
        city: `City - ${Utils.generateRandomString(5)}`,
        zipcode: `Zipcode - ${Utils.generateRandomString(5)}`,
        geo: {
          lat: `Lat - ${Utils.generateRandomString(2)}`,
          lng: `Lng - ${Utils.generateRandomString(2)}`,
        },
      },
      phone: `Phone - ${Utils.generateRandomPhone()}`,
      website: `Website - ${Utils.generateRandomString(5)}`,
      company: {
        name: `Name - ${Utils.generateRandomString(5)}`,
        catchPhrase: `Catch Phrase - ${Utils.generateRandomString(5)}`,
        bs: `Bs - ${Utils.generateRandomString(5)}`,
      },
    };
  }
}
