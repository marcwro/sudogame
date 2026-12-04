# Sudokrok — prototyp

Sudoku od 4×4 do 25×25, 5 poziomów trudności, "Podróż" przez światy, tryb kolorów, wyzwanie dnia.

## Pliki
- `src/engine.js` — generator plansz i solvery (bez DOM). Test: `node -e "require('./src/engine.js')"`.
- `src/app.html` — interfejs gry (HTML, CSS, JS). Miejsce `/*ENGINE*/` wypełnia build.
- `src/story.js` — nazwy krain i zadań we wszystkich językach.
- `src/saga-cyber.js` — fabuła Cyberpunka z dialogami (obsada w `SAGA_CAST`).
- `src/saga.js` — fabuła trzech stylów (Bajka, Fantasy, Cyberpunk): sceny przed zadaniem, skutki po zadaniu, nowe wydarzenia przy powtórkach, pochwały, finał krainy z darem.
- `src/map.js` — mapy podróży: trasa, węzły, podpisy (SVG) na malowanym tle.
- `tools/paintmap.py` — maluje tła map (`www/maps/*.webp`) dla 3 stylów: `python3 tools/paintmap.py fantasy kids cyber` (numpy, pillow, scipy). Nowa kraina = nowy przepis w `fantasy_lands()`, `kids_lands()`, `cyber_lands()`.
- `src/detail.js`, `src/art-*.js` — starsze wektorowe szczegóły (zapas, gdy brak obrazu).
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
