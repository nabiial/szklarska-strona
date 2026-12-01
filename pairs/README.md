# Galeria zdjęć i koncepcji

Na stronie głównej działa jedna wspólna galeria. Podczas przewijania w tym samym kadrze obrazy przechodzą kolejno:

1. `Jadalnia.webp` → `Jadalnia-koncept.webp`
2. `Ogrod-zimowy.webp` → `Ogrod-zimowy-koncept.webp`
3. `kuchnia.webp` → `kuchnia-koncept.webp`
4. `sauna.webp` → `sauna-koncept.webp`

Wszystkie osiem obrazów jest w formacie WebP i znajduje się w:
`assets/library/concepts/pairs/`

## Implementacja

- `/js/22-pairs-scroll-showcase.js` — buduje jedną galerię i steruje przejściami przy scrollowaniu.
- `/concept-pairs.css` — ustawia wspólny kadr i przestrzeń przewijania.
- `/index.html` — ładuje skrypt oraz arkusz stylów.

Galeria nie wyświetla osobnych kart, tytułów, etykiet ani opisów.
