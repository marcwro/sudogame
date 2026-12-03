# Sudoku Ascent

AI generated game of Sudoku with levels and storyline.

Sudoku od 4×4 do 25×25, 5 poziomów trudności, "Podróż" przez światy na mapie (3 style: Bajka, Fantasy, Cyberpunk), historia przed każdym poziomem, tryb kolorów, wyzwanie dnia.

## Pliki
- `src/engine.js` — generator plansz i solvery (bez DOM). Test: `node -e "require('./src/engine.js')"`.
- `src/app.html` — interfejs gry (HTML, CSS, JS). Miejsce `/*ENGINE*/` wypełnia build.
- `src/i18n.js` — teksty interfejsu w 15 językach.
- `src/story.js` — historia podróży i morały krain (PL, EN).
- `src/scenes.js` — scena fabularna przed każdym poziomem (PL, EN).
- `src/map.js` — mapy: ogólna i szczegółowa dla każdej krainy.
- `src/detail.js` — wspólny silnik szczegółów map (pola, lasy, góry, osady, punkty przy zadaniach). Każda zmiana wyglądu idzie tędy, więc działa we wszystkich krainach.
- `src/art-kids.js`, `src/art-fantasy.js`, `src/art-cyber.js` — rysunki dla trzech stylów map.
- `build.py` — buduje `www/index.html` (pełna aplikacja PWA) i `dist/sudokrok.html` (wersja do podglądu).
- `www/` — gotowa aplikacja: `index.html`, `manifest.json`, `sw.js` (offline), `icon.svg`.

## Uruchomienie
1. `python3 build.py`
2. `cd www && python3 -m http.server 8080`
3. Otwórz http://localhost:8080

## Aplikacja na telefon (Capacitor 9)
Projekt mobilny jest gotowy: foldery `android/` i `ios/`, plik `capacitor.config.ts` (id aplikacji `pl.sudokrok.app`).
Wymagania: Node.js 24+, Android Studio (Android), Mac z Xcode (iOS).

1. `npm install`
2. Po każdej zmianie gry: `npm run sync` (buduje `www/` i kopiuje do aplikacji).
3. Android: `npm run android` otwiera projekt w Android Studio. Tam Run (telefon przez USB) albo Build > Generate Signed App Bundle (plik .aab do Google Play).
4. iOS: `npm run ios` otwiera Xcode (tylko na Macu). Tam Run albo Product > Archive (App Store).
5. Reklamy: `@capacitor-community/admob`. Zakupy: np. RevenueCat (`@revenuecat/purchases-capacitor`).
6. Podmień symulacje w `src/app.html`: funkcje `showAd()` i obsługę `data-buy` w sklepie.

Bez instalacji: wersję `www/` wgraj na dowolny serwer HTTPS. Na telefonie otwórz stronę i wybierz "Dodaj do ekranu głównego". Gra działa wtedy jak aplikacja, także offline.

Płatności i reklamy w prototypie są symulowane.
