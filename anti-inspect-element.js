/**
 * Anti inspect element
 * Based on the plugin by san randry (MIT license), see vendor-licenses/.
 * Blocks right click and the usual DevTools / view-source shortcuts.
 *
 * Differences from the original: the original returned false for ANY keydown
 * while Ctrl or Shift was held, which also blocks capital letters and
 * Ctrl+C / Ctrl+V in input fields. This version only blocks the real shortcuts.
 * Note: this is a deterrent only. It cannot stop someone who really wants to
 * read the page source.
 */
(function () {
  'use strict';

  var isEditable = function (el) {
    return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  };

  // disable right click (still allowed inside input fields so paste works)
  document.addEventListener('contextmenu', function (e) {
    if (isEditable(e.target)) return;
    e.preventDefault();
  });

  // disable DevTools / view-source shortcuts
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    var blocked =
      e.key === 'F12' || // F12
      (ctrl && e.shiftKey && (k === 'i' || k === 'c' || k === 'j')) || // Ctrl+Shift+I / C / J
      (ctrl && e.altKey && (k === 'i' || k === 'u')) || // Cmd+Opt+I / U (macOS)
      (ctrl && !e.shiftKey && k === 'u'); // Ctrl+U
    if (blocked) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();
