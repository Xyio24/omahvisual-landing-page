import { reducedMotion } from './appear';

/**
 * Baris yang berjalan terus. Struktur: [data-ticker] > .track > item.
 * data-ticker = kecepatan (piksel per detik), data-reverse = ke kanan.
 */
export function setupTickers() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-ticker]')) {
    const track = root.querySelector<HTMLElement>('.track')!;
    const originals = [...track.children] as HTMLElement[];
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = () => {
      const first = originals[0].offsetLeft;
      const last = originals[originals.length - 1];
      return last.offsetLeft + last.offsetWidth - first + gap;
    };
    let copies = 1;
    const fill = () => {
      // Salin isi sampai layar selebar apa pun tetap penuh
      while (copies < Math.ceil(root.offsetWidth / distance()) + 1) {
        for (const item of originals) {
          const clone = item.cloneNode(true) as HTMLElement;
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll<HTMLElement>('a, button').forEach((el) => (el.tabIndex = -1));
          track.append(clone);
        }
        copies++;
      }
    };
    fill();
    if (reducedMotion) continue;

    const speed = Number(root.dataset.ticker);
    let animation: Animation;
    let visible = false;
    const start = () => {
      const width = distance();
      const time = animation?.currentTime;
      animation?.cancel();
      const frames = [{ transform: 'translateX(0)' }, { transform: `translateX(${-width}px)` }];
      if ('reverse' in root.dataset) frames.reverse();
      animation = track.animate(frames, { duration: (width / speed) * 1000, iterations: Infinity });
      if (time) animation.currentTime = time;
      if (!visible) animation.pause();
    };
    start();
    new ResizeObserver(() => { fill(); start(); }).observe(originals[0]);
    addEventListener('resize', fill);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) animation.play();
      else animation.pause();
    }).observe(root);
  }
}
