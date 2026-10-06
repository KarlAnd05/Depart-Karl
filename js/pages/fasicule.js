// Fasicule — the booklet's pages shown as a flip book (js/vendor/page-flip.browser.js).
// Two pages side by side on wide screens, one page at a time on phones.
import '../core/site.js';

const $ = (id) => document.getElementById(id);
const status = $('status');
const prev = $('prev');
const next = $('next');
const count = $('page-count');

// The library is a classic script loaded with `defer`, so it is ready before
// this module runs; this check only matters if the file failed to load.
if (!window.St?.PageFlip) {
  status.textContent = 'The book could not be loaded. Please refresh the page.';
  status.className = 'notice notice-error';
} else {
  const book = new window.St.PageFlip($('book'), {
    width: 560, // size of ONE page; pages are square
    height: 560,
    size: 'stretch',
    minWidth: 240,
    maxWidth: 560,
    minHeight: 240,
    maxHeight: 560,
    showCover: false, // pages are designed in pairs (1 + 2, 3 + 4, …)
    usePortrait: true,
    maxShadowOpacity: 0.45,
    mobileScrollSupport: false, // let people scroll the page past the book
  });
  book.loadFromHTML(document.querySelectorAll('#book .book-page'));

  const total = book.getPageCount();

  function update() {
    const i = book.getCurrentPageIndex();
    const spread = book.getOrientation() === 'landscape' && i + 1 < total;
    count.textContent = spread ? `Pages ${i + 1}–${i + 2} of ${total}` : `Page ${i + 1} of ${total}`;
    prev.disabled = i === 0;
    next.disabled = i + (spread ? 2 : 1) >= total;
  }

  book.on('flip', update);
  book.on('changeOrientation', update);
  update();

  prev.addEventListener('click', () => book.flipPrev());
  next.addEventListener('click', () => book.flipNext());
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowLeft') book.flipPrev();
    if (e.key === 'ArrowRight') book.flipNext();
  });
}
