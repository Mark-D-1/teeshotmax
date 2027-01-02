/* Light copies of stored shot pictures for the plain pages. Same rules as lib/thumb.ts: keep the two together. */
(function () {
  var HOSTS = ["d3swqc5tw3uwwq.cloudfront.net", "d3u650ez352s8w.cloudfront.net"];
  window.teeshotThumb = function (url, width) {
    if (!url) return "";
    try {
      var at = new URL(url, location.href);
      if (HOSTS.indexOf(at.hostname) < 0 || at.searchParams.has("X-Amz-Signature")) return url;
      return "/_next/image?url=" + encodeURIComponent(url) + "&w=" + width + "&q=60";
    } catch (e) {
      return url;
    }
  };
  /* When the light copy cannot be made, show the original (data-full), and without one remove the picture. */
  addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG" || !img.dataset || img.dataset.full == null) return;
    var full = img.dataset.full;
    delete img.dataset.full;
    if (full && img.getAttribute("src") !== full) img.src = full;
    else img.remove();
  }, true);
})();
