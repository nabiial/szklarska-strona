# Biblioteka zdjęć — najważniejsze informacje

**Do masowego dodawania zdjęć używaj folderów i GitHub Desktop.** Nie musisz przesyłać 300 zdjęć pojedynczo przez Pages CMS.

Pełna instrukcja: `README-AUTOMATYCZNE-ZDJECIA.md`.

## Jak działa automatyczna biblioteka

- `assets/library/rooms/<slug>/` — zdjęcia każdego pomieszczenia.
- `assets/library/property/` — zdjęcia domu i otoczenia.
- `assets/library/plans/<slug>/` — rzuty poszczególnych kondygnacji.
- `assets/library/concepts/<slug>/` — wizualizacje koncepcji z sekcji „Potencjał”.
- `scripts/sync-photo-folders.js` — skanuje powyższe foldery i aktualizuje dane `data/*.json` przed wdrożeniem.
- `js/13-library-sync.js` — wyświetla dane galerii na stronie głównej.
- `js/16-cms-room-page.js` — tworzy jedną ciągłą galerię pokoju: najpierw zdjęcia główne, następnie zdjęcia z folderu `closeup`.

## Jednorazowa konfiguracja Cloudflare Pages

W `Workers & Pages → szklarska-strona → Settings → Builds & deployments` ustaw:

- **Build command:** `node scripts/sync-photo-folders.js`
- **Build output directory:** `.`
- **Root directory:** puste

To ważne: bez tej komendy Cloudflare opublikuje pliki, ale nie przeskanuje folderów zdjęć.

## Podstawowa zasada

W folderze pomieszczenia umieść `cover.webp` jako okładkę i dowolną liczbę dodatkowych zdjęć. Skrypt automatycznie dopisze je do galerii i zmodyfikuje wygenerowane dane. Po skopiowaniu zdjęć otwórz GitHub Desktop, zatwierdź zmianę (`Commit to main`) i wyślij ją (`Push origin`). Po wdrożeniu o statusie `Success` zdjęcia będą widoczne na stronie.


## Główna galeria — ponumerowane zdjęcia

Wszystkie zdjęcia głównej galerii umieszczaj bezpośrednio w folderze `assets/library/gallery/`.
Nie dziel ich na pomieszczenia i nie dodawaj podpisów pokoi. Pliki muszą mieć numer w nazwie, np. `1.webp`, `2.webp`, `2B.webp`, `3.png`. Skrypt sortuje najpierw po numerze, a przy takim samym numerze po literze, więc `2B` pojawia się po `2`, a przed `3`.

Podczas wdrożenia `scripts/sync-photo-folders.js` generuje `data/gallery.json` i osadza listę zdjęć w polskiej, angielskiej i niemieckiej stronie. Główna galeria wyświetla wszystkie obrazy w jednej siatce, bez nagłówków pomieszczeń. Stare foldery `property` i `rooms` pozostają na razie oddzielnymi źródłami dla innych części strony.


## Porządek i współdzielenie plików

Główna galeria korzysta z `assets/library/gallery/`. Jeżeli fotografia z głównej galerii jest również używana na podstronie pokoju, należy wskazać ten sam plik z folderu `gallery`, zamiast przechowywać drugą kopię w folderze pokoju. Synchronizacja zachowuje takie odwołania. Foldery `rooms/<slug>/` nadal mogą zawierać dodatkowe zdjęcia potrzebne na podstronach pomieszczeń.
