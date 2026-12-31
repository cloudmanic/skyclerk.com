//
// Date: 2026-12-31
// Author: Spicer Matthews (spicer@skyclerk.com)
// Copyright: 2026 Cloudmanic Labs, LLC. All rights reserved.
//

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
// The same source Hugo puts on every page.
const source = fs.readFileSync(path.join(__dirname, "../assets/js/nav.js"), "utf8");

// createMenu runs the real script against a stand-in for the page: one menu, its button and one link.
// It returns the pieces a test needs to click, press a key and read the result.
function createMenu() {
  const handlers = {};
  const classes = new Set();
  const toggle = { attrs: { "aria-expanded": "false" } };
  // The script reads and writes only the open class and the button's aria-expanded.
  const nav = {
    classList: {
      contains: function(name) { return classes.has(name); },
      toggle: function(name, on) { if (on) { classes.add(name); } else { classes.delete(name); } }
    },
    querySelector: function() { return toggle; }
  };
  toggle.setAttribute = function(name, value) { toggle.attrs[name] = value; };
  // closest answers as the browser would for an element inside the menu.
  toggle.closest = function(selector) { return selector === "[data-nav-toggle]" ? toggle : nav; };
  const link = { closest: function(selector) { return selector === "[data-nav-toggle]" ? null : (selector === "[data-nav] a" ? link : nav); } };
  const outside = { closest: function() { return null; } };
  const document = {
    addEventListener: function(name, handler) { handlers[name] = handler; },
    querySelector: function() { return classes.has("is-open") ? nav : null; }
  };
  vm.runInNewContext(source, { document: document });
  return {
    click: function(target) { handlers.click({ target: target }); },
    key: function(key) { handlers.keydown({ key: key }); },
    isOpen: function() { return classes.has("is-open"); },
    toggle: toggle,
    link: link,
    outside: outside
  };
}

// The button must open and close the menu and keep screen readers told of it.
test("the menu button opens and closes the menu", function() {
  const menu = createMenu();
  menu.click(menu.toggle);
  assert.equal(menu.isOpen(), true);
  assert.equal(menu.toggle.attrs["aria-expanded"], "true");
  menu.click(menu.toggle);
  assert.equal(menu.isOpen(), false);
  assert.equal(menu.toggle.attrs["aria-expanded"], "false");
});

// A link to a part of the same page loads nothing, so only the script can close the menu.
test("a click on a menu link closes the menu", function() {
  const menu = createMenu();
  menu.click(menu.toggle);
  menu.click(menu.link);
  assert.equal(menu.isOpen(), false);
});

// Escape closes an open menu; other keys and clicks elsewhere must leave it alone.
test("Escape closes the menu and other input does not", function() {
  const menu = createMenu();
  menu.click(menu.toggle);
  menu.key("a");
  menu.click(menu.outside);
  assert.equal(menu.isOpen(), true);
  menu.key("Escape");
  assert.equal(menu.isOpen(), false);
  assert.equal(menu.toggle.attrs["aria-expanded"], "false");
  // With no open menu there is nothing to close, and the script must not fail.
  menu.key("Escape");
});
