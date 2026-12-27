import { animate, inView, type AnimationOptions, type DOMKeyframesDefinition } from 'motion';

// Efek muncul. Pakai dengan atribut data-appear="nama" di elemen mana saja.
// `amount` = bagian elemen yang harus terlihat dulu. Tanpa `amount`, animasi jalan saat halaman dibuka.
interface Effect { from: DOMKeyframesDefinition; transition: AnimationOptions; amount?: number }
const outQuad = [0.5, 1, 0.89, 1] as const;
const card = (delay: number): Effect => ({
  from: { opacity: 0, y: 20 }, transition: { type: 'spring', bounce: 0.4, duration: 0.8, delay }, amount: 0.5,
});
const effects: Record<string, Effect> = {
  cta1: { from: { opacity: 0.001, y: 46 }, transition: { type: 'spring', bounce: 0, duration: 1, delay: 1.1 } },
  cta2: { from: { opacity: 0.001, y: 46 }, transition: { type: 'spring', bounce: 0, duration: 1, delay: 1.2 } },
  logos: { from: { opacity: 0 }, transition: { duration: 0.8, ease: [0.44, 0, 0.56, 1] }, amount: 0 },
  project: { from: { opacity: 0.001, y: 16 }, transition: { duration: 1, delay: matchMedia('(max-width: 809.98px)').matches ? 1.2 : 0.2, ease: [0.12, 0.23, 0.2, 0.95] } },
  button: { from: { opacity: 0.001, scale: 0.8 }, transition: { duration: 0.8, delay: 0.4, ease: [0.12, 0.23, 0.5, 1] } },
  card1: card(0.1),
  card2: card(0.2),
  card3: card(0.3),
  faq: { from: { opacity: 0, y: 24 }, transition: { duration: 1.5, delay: 0.6, ease: [0.12, 0.23, 0.2, 0.95] }, amount: 0 },
  footer: { from: { opacity: 0, y: 40 }, transition: { duration: 0.8, delay: 0.4, ease: outQuad }, amount: 0 },
  floating: { from: { opacity: 0, y: 40 }, transition: { duration: 0.8, delay: 1.9, ease: outQuad } },
};
const rest: Record<string, number> = { opacity: 1, x: 0, y: 0, scale: 1 };

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function setupAppear() {
  for (const el of document.querySelectorAll<HTMLElement>('[data-appear]')) {
    const effect = effects[el.dataset.appear!];
    if (!effect || reducedMotion) { el.style.opacity = '1'; continue; }
    const keyframes = Object.fromEntries(Object.entries(effect.from).map(([key, from]) => [key, [from, rest[key]]]));
    const play = () => {
      animate(el, keyframes as DOMKeyframesDefinition, effect.transition).then(() => {
        // Transform dilepas supaya position: sticky dan fixed di dalamnya tetap normal
        el.style.transform = '';
      });
    };
    if (effect.amount === undefined) play();
    else inView(el, () => { play(); }, { amount: effect.amount });
  }
}
