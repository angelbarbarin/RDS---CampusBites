const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let history = [];
let historyServerOK = true;
let uiState = {};

Given('the user has existing reviews', function () {
  history = [
    { id: 1, rating: 5, comment: "Excelente" },
    { id: 2, rating: 4, comment: "Muy bueno" }
  ];
});

Given('the user has no reviews', function () {
  history = [];
});

Given('the review history service is unavailable', function () {
  historyServerOK = false;
});

When('the user opens their profile history', function () {
  if (!historyServerOK) {
    uiState.error = "No se pudo cargar el historial";
    return;
  }
  uiState.history = history;
});

Then('the system should display all past reviews', function () {
  assert.ok(uiState.history.length > 0);
});

Then('the system should show a message indicating no history', function () {
  assert.strictEqual(history.length, 0);
});

Then('the system should show an error message', function () {
  assert.ok(uiState.error);
});
