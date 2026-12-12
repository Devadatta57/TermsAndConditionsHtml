/*
 * Contents "you are here" marker.
 * Highlights, in the Contents panel, the term currently being read: the last term whose top
 * has scrolled past a line 30% of the way down the window. Before any has, the first is marked;
 * at the very bottom of the page, the last is marked. Mirrors the original React useActiveSection
 * hook. Smooth scrolling is handled in CSS (html { scroll-behavior: smooth }).
 */
(function () {
  'use strict';

  var LINE_RATIO = 0.3;

  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__link'));
  if (!links.length) return;

  // Map each nav link to the section id it points at, in page order.
  var sections = links
    .map(function (link) {
      var id = (link.getAttribute('href') || '').replace(/^#/, '');
      return { link: link, id: id, el: document.getElementById(id) };
    })
    .filter(function (entry) {
      return entry.el;
    });

  if (!sections.length) return;

  var frame = 0;
  var currentId = null;

  function setActive(id) {
    if (id === currentId) return;
    currentId = id;
    sections.forEach(function (entry) {
      if (entry.id === id) {
        entry.link.setAttribute('aria-current', 'true');
      } else {
        entry.link.removeAttribute('aria-current');
      }
    });
  }

  function update() {
    frame = 0;
    var innerHeight = window.innerHeight;
    var scrollY = window.scrollY;
    var atEnd =
      innerHeight + scrollY >= document.documentElement.scrollHeight - 2;

    var current = sections[0].id;

    if (atEnd) {
      current = sections[sections.length - 1].id;
    } else {
      var line = innerHeight * LINE_RATIO;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.getBoundingClientRect().top <= line) {
          current = sections[i].id;
        }
      }
    }

    setActive(current);
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
})();
