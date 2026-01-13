document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("toggle");

    browser.storage.local.get("filterEnabled").then((result) => {

      toggle.checked = result.filterEnabled !== false;
    });

    toggle.addEventListener("change", (e) => {
      browser.storage.local.set({ filterEnabled: e.target.checked });
    });
  });
