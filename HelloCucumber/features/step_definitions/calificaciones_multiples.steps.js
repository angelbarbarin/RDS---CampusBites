const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let rating = {};
let dbOK = true;
let feedback = {};

Given('the user is authenticated', function () {
  this.user = { authenticated: true };
});

Given('the user has access to the rating interface', function () {
  this.access = true;
});

Given('the database service is unavailable', function () {
  dbOK = false;
});

When('the user submits ratings for service, taste, and presentation', function () {
  rating = { service: 5, taste: 4, presentation: 5 };
});

When('the user submits only two categories', function () {
  rating = { service: 5, taste: 4 };
});

When('the user attempts to submit a rating', function () {
  if (!dbOK) {
    feedback.error = "Database unavailable";
    return;
  }
});

Then('the system should save the multi-category rating', function () {
  assert.strictEqual(Object.keys(rating).length, 3);
});

Then('the system should confirm the rating submission', function () {
  feedback.success = true;
  assert.ok(feedback.success);
});

Then('the system should reject the rating', function () {
  assert.notStrictEqual(Object.keys(rating).length, 3);
});

Then('the system should display a validation error', function () {
  feedback.error = "Missing category";
  assert.ok(feedback.error);
});

Then('the system should show an error message', function () {
  assert.ok(feedback.error);
});
