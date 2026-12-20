import { expect } from '@playwright/test';
import { UserPayload } from '../../models/jsonplaceholder/user.model';

export class UsersValidator {
  static validateUserStructure(responseBody: UserPayload): void {
    expect(responseBody).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        address: expect.any(Object),
        phone: expect.any(String),
        website: expect.any(String),
        company: expect.any(Object),
      }),
    );

    expect(responseBody.address).toEqual(
      expect.objectContaining({
        street: expect.any(String),
        suite: expect.any(String),
        city: expect.any(String),
        zipcode: expect.any(String),
        geo: expect.any(Object),
      }),
    );

    expect(responseBody.address.geo).toEqual(
      expect.objectContaining({
        lat: expect.any(String),
        lng: expect.any(String),
      }),
    );

    expect(responseBody.company).toEqual(
      expect.objectContaining({
        name: expect.any(String),
        catchPhrase: expect.any(String),
        bs: expect.any(String),
      }),
    );
  }

  static validateUserMatchesPayload(
    responseBody: UserPayload,
    payload: UserPayload,
  ): void {
    expect(responseBody.name).toBe(payload.name);
    expect(responseBody.username).toBe(payload.username);
    expect(responseBody.email).toBe(payload.email);

    expect(responseBody.address).toMatchObject({
      street: payload.address.street,
      suite: payload.address.suite,
      city: payload.address.city,
      zipcode: payload.address.zipcode,
      geo: {
        lat: payload.address.geo.lat,
        lng: payload.address.geo.lng,
      },
    });

    expect(responseBody.phone).toBe(payload.phone);
    expect(responseBody.website).toBe(payload.website);

    expect(responseBody.company).toMatchObject({
      name: payload.company.name,
      catchPhrase: payload.company.catchPhrase,
      bs: payload.company.bs,
    });
  }
}
