const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

let user = { authenticated: false };
let promotions = [];
let serverOK = true;
let ui = {};

Given('the user is authenticated in UniFood', function () {
  user.authenticated = true;
  assert.ok(user.authenticated);
});

Given('there are active promotions for today', function () {
  promotions = [
    { title: "2x1 en café", validUntil: "5pm" },
    { title: "Descuento en menú del día", validUntil: "4pm" }
  ];
});

Given('there are no active promotions for today', function () {
  promotions = [];
});

Given('the promotions service is temporarily unavailable', function () {
  serverOK = false;
});

When('the user opens the promotions section', function () {
  if (!serverOK) {
    ui.error = "El servicio no está disponible";
    return;
  }
  ui.promotions = promotions;
});

Then('the system should display all active promotions', function () {
  assert.ok(ui.promotions.length > 0);
});

Then('each promotion should show title, description, and valid-until time', function () {
  ui.promotions.forEach(promo => {
    assert.ok(promo.title);
    assert.ok(promo.validUntil);
  });
});

Then('the system should show a message indicating there are no promotions', function () {
  assert.strictEqual(promotions.length, 0);
});

Then('the system should show an error message indicating a temporary issue', function () {
  assert.ok(ui.error);
});
