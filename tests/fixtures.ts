import { test as base, expect } from '@playwright/test';

export const BASE_URL = 'https://restful-booker.herokuapp.com';

type BookerFixtures = {
  token: string;
  bookingid: number;
};

export const test = base.extend<BookerFixtures>({
  token: async ({ request }, use) => {
    const response = await request.post(`${BASE_URL}/auth`, {
      headers: { 'Content-Type': 'application/json' },
      data: {
        username: 'admin',
        password: 'password123',
      },
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.token).toBeDefined();
    expect(typeof data.token).toBe('string');

    await use(data.token);
  },

  bookingid: async ({ request }, use) => {
    const new_book = {
      firstname: 'Jim',
      lastname: 'Brown',
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: '2018-01-01',
        checkout: '2019-01-01',
      },
      additionalneeds: 'Breakfast',
    };

    const response = await request.post(`${BASE_URL}/booking`, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      data: new_book,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.bookingid).toBeDefined();
    expect(typeof data.bookingid).toBe('number');

    await use(data.bookingid);
  },
});

export { expect };
