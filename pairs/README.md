# Galeria zdjęć i koncepcji

Na stronie głównej działa jedna wspólna galeria. Kolejność:
1. `Jadalnia.webp` → `Jadalnia-koncept.webp`
2. `Ogrod-zimowy.webp` → `Ogrod-zimowy-koncept.webp`
3. `kuchnia.webp` → `kuchnia-koncept.webp`
4. `sauna.webp` → `sauna-koncept.webp`

Pierwsze sześć poziomych obrazów jest przygotowywanych jako WebP 1920×1080 w `assets/library/concepts/pairs-normalized/`.

Ostatnia para sauny pozostaje w oryginalnym pionowym formacie w `assets/library/concepts/pairs/` i jest wyświetlana bez przycinania (`object-fit: contain`).

Każde zdjęcie jest widoczne dłużej podczas przewijania:
- desktop: ok. 90vh na jeden krok,
- mobile: ok. 82vh na jeden krok.

## Implementacja
- `/js/22-pairs-scroll-showcase.js` — jedna galeria i przejścia przy scrollowaniu.
- `/concept-pairs.css` — wspólny kadr, czas przewijania i pionowe zdjęcia.
- `/scripts/normalize-concept-pairs.py` — przygotowanie sześciu poziomych kopii WebP.
