import { test, expect, BASE_URL } from './fixtures';

test.describe('API restful-booker with fixtures', () => {
    // Restful Booker returns 201 for ping, not 200 — asserted per the API's actual behaviour
  test('Ping', {tag: ['@ping'],}, async ({ request }) => {
    const response = await request.get(`${BASE_URL}/ping`);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
  });

  test('Auth - CreateToken', { tag: ['@auth'],}, async ({ request }) => {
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
    expect(typeof data).toBe('object');
    expect(data.token).toBeDefined();
    expect(typeof data.token).toBe('string');
  });

  test('Booking - CreateBooking', {tag: ['@create'],}, async ({ request }) => {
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
    expect(typeof data).toBe('object');
    expect(data.bookingid).toBeDefined();
    expect(typeof data.bookingid).toBe('number');
    expect(data.booking).toBeDefined();

    const booking = data.booking;
    expect(booking.firstname).toBeDefined();
    expect(booking.lastname).toBeDefined();
    expect(booking.totalprice).toBeDefined();
    expect(booking.depositpaid).toBeDefined();
    expect(booking.bookingdates).toBeDefined();
    expect(booking.bookingdates.checkin).toBeDefined();
    expect(booking.bookingdates.checkout).toBeDefined();
    expect(booking.additionalneeds).toBeDefined();

    expect(typeof booking.firstname).toBe('string');
    expect(typeof booking.lastname).toBe('string');
    expect(typeof booking.totalprice).toBe('number');
    expect(typeof booking.depositpaid).toBe('boolean');
    expect(typeof booking.bookingdates).toBe('object');
    expect(typeof booking.bookingdates.checkin).toBe('string');
    expect(typeof booking.bookingdates.checkout).toBe('string');
    expect(typeof booking.additionalneeds).toBe('string');

    expect(booking.firstname).toBe(new_book.firstname);
    expect(booking.lastname).toBe(new_book.lastname);
    expect(booking.totalprice).toBe(new_book.totalprice);
    expect(booking.depositpaid).toBe(new_book.depositpaid);
    expect(booking.bookingdates).toEqual(new_book.bookingdates);
    expect(booking.bookingdates.checkin).toBe(new_book.bookingdates.checkin);
    expect(booking.bookingdates.checkout).toBe(new_book.bookingdates.checkout);
    expect(booking.additionalneeds).toBe(new_book.additionalneeds);
  });

  test('Booking - GetBookingIds', { tag: ['@get', '@get_all'],}, async ({ request }) => {
    const response = await request.get(`${BASE_URL}/booking`);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
    // for (const elem of data) {
    //   expect(elem.bookingid).toBeDefined();
    //   expect(typeof elem.bookingid).toBe('number');
    // }
  });

  test('Booking - GetBookingIds | Filter by name', { tag: ['@get', '@filter'],}, async ({ request }) => {
    const firstname = 'sally';
    const lastname = 'brown';
    const response = await request.get(
      `${BASE_URL}/booking?firstname=${firstname}&lastname=${lastname}`
    );
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
    for (const elem of data) {
      expect(elem.bookingid).toBeDefined();
      expect(typeof elem.bookingid).toBe('number');
    }
  });

  test('Booking - GetBookingIds | Filter by checkin/checkout', {tag: ['@get', '@filter'],}, async ({ request }) => {
    const checkin = '2014-03-13';
    const checkout = '2014-05-21';
    const response = await request.get(
      `${BASE_URL}/booking?checkin=${checkin}&checkout=${checkout}`
    );
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
    for (const elem of data) {
      expect(elem.bookingid).toBeDefined();
      expect(typeof elem.bookingid).toBe('number');
    }
  });

  test('Booking - GetBooking', { tag: ['@get', '@get_by_id'],}, async ({ request, bookingid }) => {
    const response = await request.get(`${BASE_URL}/booking/${bookingid}`);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(typeof data).toBe('object');
    expect(data.firstname).toBeDefined();
    expect(data.lastname).toBeDefined();
    expect(data.totalprice).toBeDefined();
    expect(data.depositpaid).toBeDefined();
    expect(data.bookingdates).toBeDefined();
    expect(data.bookingdates.checkin).toBeDefined();
    expect(data.bookingdates.checkout).toBeDefined();
    expect(data.additionalneeds).toBeDefined();

    expect(typeof data.firstname).toBe('string');
    expect(typeof data.lastname).toBe('string');
    expect(typeof data.totalprice).toBe('number');
    expect(typeof data.depositpaid).toBe('boolean');
    expect(typeof data.bookingdates).toBe('object');
    expect(typeof data.bookingdates.checkin).toBe('string');
    expect(typeof data.bookingdates.checkout).toBe('string');
    expect(typeof data.additionalneeds).toBe('string');
  });

  test('Booking - UpdateBooking', { tag: ['@update', '@put'],}, async ({ request, token, bookingid }) => {
    const updated_data = {
      firstname: 'James',
      lastname: 'Brown',
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: '2018-01-01',
        checkout: '2019-01-01',
      },
      additionalneeds: 'Breakfast',
    };

    const response = await request.put(`${BASE_URL}/booking/${bookingid}`, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: `token=${token}`,
      },
      data: updated_data,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.firstname).toBeDefined();
    expect(data.lastname).toBeDefined();
    expect(data.totalprice).toBeDefined();
    expect(data.depositpaid).toBeDefined();
    expect(data.bookingdates).toBeDefined();
    expect(data.bookingdates.checkin).toBeDefined();
    expect(data.bookingdates.checkout).toBeDefined();
    expect(data.additionalneeds).toBeDefined();

    expect(typeof data.firstname).toBe('string');
    expect(typeof data.lastname).toBe('string');
    expect(typeof data.totalprice).toBe('number');
    expect(typeof data.depositpaid).toBe('boolean');
    expect(typeof data.bookingdates).toBe('object');
    expect(typeof data.bookingdates.checkin).toBe('string');
    expect(typeof data.bookingdates.checkout).toBe('string');
    expect(typeof data.additionalneeds).toBe('string');

    expect(data.firstname).toBe(updated_data.firstname);
    expect(data.lastname).toBe(updated_data.lastname);
    expect(data.totalprice).toBe(updated_data.totalprice);
    expect(data.depositpaid).toBe(updated_data.depositpaid);
    expect(data.bookingdates).toEqual(updated_data.bookingdates);
    expect(data.bookingdates.checkin).toBe(updated_data.bookingdates.checkin);
    expect(data.bookingdates.checkout).toBe(updated_data.bookingdates.checkout);
    expect(data.additionalneeds).toBe(updated_data.additionalneeds);
  });

  test('Booking - PartialUpdateBooking', { tag: ['@update', '@patch'],}, async ({ request, token, bookingid }) => {
    const partial_data = {
      firstname: 'James',
      lastname: 'Brown',
    };

    const response = await request.patch(`${BASE_URL}/booking/${bookingid}`, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Cookie: `token=${token}`,
      },
      data: partial_data,
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    expect(data.firstname).toBeDefined();
    expect(data.lastname).toBeDefined();
    expect(data.totalprice).toBeDefined();
    expect(data.depositpaid).toBeDefined();
    expect(data.bookingdates).toBeDefined();
    expect(data.bookingdates.checkin).toBeDefined();
    expect(data.bookingdates.checkout).toBeDefined();
    expect(data.additionalneeds).toBeDefined();

    expect(typeof data.firstname).toBe('string');
    expect(typeof data.lastname).toBe('string');
    expect(typeof data.totalprice).toBe('number');
    expect(typeof data.depositpaid).toBe('boolean');
    expect(typeof data.bookingdates).toBe('object');
    expect(typeof data.bookingdates.checkin).toBe('string');
    expect(typeof data.bookingdates.checkout).toBe('string');
    expect(typeof data.additionalneeds).toBe('string');

    expect(data.firstname).toBe(partial_data.firstname);
    expect(data.lastname).toBe(partial_data.lastname);
    expect(data.totalprice).toBe(111);
    expect(data.depositpaid).toBe(true);
    expect(data.bookingdates.checkin).toBe('2018-01-01');
    expect(data.bookingdates.checkout).toBe('2019-01-01');
    expect(data.additionalneeds).toBe('Breakfast');
  });

  test('Booking - DeleteBooking', { tag: ['@delete'], }, async ({ request, token, bookingid }) => {
      // Restful Booker returns 201 for a successful delete, not 200 or 204
    const response = await request.delete(`${BASE_URL}/booking/${bookingid}`, {
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${token}`,
      },
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
  });
});
