/**
 * Solo Travel Society — Progressive Enhancement Scripts
 * Handles mobile navigation toggle, copy-to-clipboard share links,
 * format filtering on Essays & Letters, and lightweight client-side search.
 */

(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });
  }

  // 2. Copy Link Button in Share Bar
  const copyButtons = document.querySelectorAll(".copy-link-btn");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const url = btn.getAttribute("data-copy-url");
      if (!url) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          const originalText = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = originalText;
          }, 2000);
        });
      }
    });
  });

  // 3. Essays & Letters Format Filter
  const filterGroup = document.querySelector('[data-filter-group="essays"]');
  const essaysList = document.getElementById("essays-list");

  if (filterGroup && essaysList) {
    const buttons = filterGroup.querySelectorAll(".filter-btn");
    const items = essaysList.querySelectorAll(".filterable-item");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selected = button.getAttribute("data-filter");

        buttons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        button.classList.add("is-active");

        items.forEach(function (item) {
          const itemFormat = item.getAttribute("data-format");
          if (selected === "all" || itemFormat === selected) {
            item.hidden = false;
          } else {
            item.hidden = true;
          }
        });
      });
    });
  }

  // 4. Client-Side Search on Blog
  const searchInput = document.getElementById("blog-search-input");
  const resultsPanel = document.getElementById("blog-search-results");

  if (searchInput && resultsPanel) {
    let searchIndex = null;

    function loadIndex() {
      if (searchIndex) return Promise.resolve(searchIndex);
      return fetch("/search.json")
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          searchIndex = data;
          return data;
        })
        .catch(function () {
          return [];
        });
    }

    function escapeHtml(str) {
      const div = document.createElement("div");
      div.textContent = str;
      return div.innerHTML;
    }

    searchInput.addEventListener("input", function () {
      const query = searchInput.value.trim().toLowerCase();

      if (query.length < 2) {
        resultsPanel.hidden = true;
        resultsPanel.innerHTML = "";
        return;
      }

      loadIndex().then(function (items) {
        const matches = items.filter(function (item) {
          const titleMatch = (item.title || "").toLowerCase().includes(query);
          const excerptMatch = (item.excerpt || "").toLowerCase().includes(query);
          const tagsMatch = Array.isArray(item.tags) && item.tags.some(function (t) {
            return String(t).toLowerCase().includes(query);
          });
          return titleMatch || excerptMatch || tagsMatch;
        });

        if (matches.length === 0) {
          resultsPanel.innerHTML =
            '<p class="search-empty">No posts or essays matched &ldquo;' +
            escapeHtml(query) +
            "&rdquo;.</p>";
        } else {
          resultsPanel.innerHTML = matches
            .slice(0, 6)
            .map(function (item) {
              return (
                '<div class="search-result-item">' +
                '<span class="entry-kicker">' +
                escapeHtml(item.type) +
                " &middot; " +
                escapeHtml(item.date) +
                "</span>" +
                '<h4><a href="' +
                escapeHtml(item.url) +
                '">' +
                escapeHtml(item.title) +
                "</a></h4>" +
                "<p>" +
                escapeHtml((item.excerpt || "").slice(0, 140)) +
                "...</p>" +
                "</div>"
              );
            })
            .join("");
        }

        resultsPanel.hidden = false;
      });
    });
  }
})();
