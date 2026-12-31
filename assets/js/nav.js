//
// Date: 2026-12-31
// Author: Spicer Matthews (spicer@skyclerk.com)
// Copyright: 2026 Cloudmanic Labs, LLC. All rights reserved.
//

// The menu on a narrow window. This runs on every page, so it is kept free of any library.
(function() {
  // setMenu opens or closes the menu, and tells screen readers which of the two it is.
  function setMenu(nav, open) {
    nav.classList.toggle("is-open", open);
    var toggle = nav.querySelector("[data-nav-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  // onClick listens on the whole document, because Vue builds the header again on the
  // pages it runs on, and a listener on the button itself would be lost with the old one.
  function onClick(event) {
    var target = event.target;
    var toggle = target.closest("[data-nav-toggle]");
    if (toggle) {
      var nav = toggle.closest("[data-nav]");
      setMenu(nav, !nav.classList.contains("is-open"));
      return;
    }

    // A link to a part of the same page does not load a new page, so the menu must close itself.
    var link = target.closest("[data-nav] a");
    if (link) {
      setMenu(link.closest("[data-nav]"), false);
    }
  }

  // onKey closes the menu on Escape, as people expect of anything that opens.
  function onKey(event) {
    if (event.key !== "Escape") {
      return;
    }
    var nav = document.querySelector("[data-nav].is-open");
    if (nav) {
      setMenu(nav, false);
    }
  }

  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
})();
