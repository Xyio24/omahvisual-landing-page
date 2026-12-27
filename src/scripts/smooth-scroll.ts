import Lenis from 'lenis';

/** Scroll halus di seluruh halaman, termasuk saat link #bagian diklik. */
export const lenis = new Lenis({ duration: 1, autoRaf: true });

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!link || link.target === '_blank') return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', url.hash);
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  lenis.scrollTo(target.getBoundingClientRect().top + scrollY - margin);
});
