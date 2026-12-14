# Restful Booker — API Test Suite

REST API test suite built with Playwright and TypeScript against the
Restful Booker API.

Covers the full booking lifecycle — create, read, update, partial update
and delete — plus the auth endpoint and search filters by name and by
check-in/check-out date. Assertions check status codes, response
structure, field types and field values against the request payload. The
partial-update test also asserts that fields not sent remain unchanged.

Authentication and test data are provided through custom fixtures, so each
test requests the token or booking it needs and runs independently.
Tests are tagged (@auth, @create, @get, @filter, @update, @delete) for
selective runs.

Run with `npx playwright test`
Run a subset with npx playwright test --grep @get
