// Fix language switcher to navigate to the corresponding page instead of homepage.
// MkDocs Material's built-in alternate-link logic can fail to append the page
// path when navigation.instant is active, causing every switch to land on /.
document$.subscribe(function () {
  var currentPath = window.location.pathname; // e.g. /en/subconscious/

  // Extract the page suffix after the language prefix (/zh/ or /en/)
  var match = currentPath.match(/^\/(zh|en)\/(.*)/);
  var pageSuffix = match ? match[2] : "";

  document.querySelectorAll(".md-select__link[hreflang]").forEach(function (link) {
    var lang = link.getAttribute("hreflang");
    link.href = "/" + lang + "/" + pageSuffix;
  });
});

// Open the other first-visit guide with a full navigation. Material's instant
// navigation can use the alternate home URL before the page link is updated.
window.addEventListener("click", function (event) {
  if (!/^\/(zh|en)\/first-visit\/?$/.test(window.location.pathname)) return;
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  var alternate = event.target.closest?.('.md-select__link[hreflang="zh"], .md-select__link[hreflang="en"]');
  if (!alternate) return;

  event.preventDefault();
  event.stopImmediatePropagation();
  window.location.assign("/" + alternate.hreflang + "/first-visit/");
}, true);
