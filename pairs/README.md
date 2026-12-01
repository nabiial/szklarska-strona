# Pary: stan obecny → wizja koncepcyjna

Strona główna wyświetla 4 pary obrazów (łącznie 8 plików). Podczas przewijania każda para płynnie przechodzi ze zdjęcia rzeczywistego pokoju do jego wizualizacji koncepcyjnej.

## Wymagane pliki

Umieść obrazy w folderze `assets/library/concepts/pairs/` (zachowaj nazwy):

1. `01-room.webp` — rzeczywisty pokój 1
2. `01-concept.webp` — koncepcja pokoju 1
3. `02-room.webp` — rzeczywisty pokój 2
4. `02-concept.webp` — koncepcja pokoju 2
5. `03-room.webp` — rzeczywisty pokój 3
6. `03-concept.webp` — koncepcja pokoju 3
7. `04-room.webp` — rzeczywisty pokój 4
8. `04-concept.webp` — koncepcja pokoju 4

Najlepiej przygotować obrazy w tej samej proporcji (desktop 16:10; mobile jest kadrowany do 4:5). Zalecane: WebP, szerokość ok. 1800–2400 px.

## Kod

- `/js/22-pairs-scroll-showcase.js` — tworzy cztery bloki i steruje przenikaniem zdjęcia w koncepcję w trakcie scrollowania.
- `/pairs/pairs.css` — wygląd bloków.
- Oba pliki są podpięte na stronie głównej `index.html`.

Po dodaniu obrazów sprawdź stronę na serwerze HTTP i przewiń sekcję „Możliwe kierunki rozwoju”.
