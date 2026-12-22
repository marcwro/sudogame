# Sudoku Ascent — prototyp

Sudoku od 4×4 do 25×25, 5 poziomów trudności, "Podróż" przez światy, tryb kolorów, wyzwanie dnia.

**Zaczynasz nową rozmowę lub pracę z innym agentem? Najpierw przeczytaj [KONTEKST.md](KONTEKST.md).** Zawiera zasady, decyzje, stan gry i otwarte sprawy.

## Pliki
- `src/engine.js` — generator plansz i solvery (bez DOM). Test: `node -e "require('./src/engine.js')"`.
- `src/app.html` — znaczniki HTML interfejsu. Build wstawia tu style, logikę i moduły.
- `src/style.css` — style gry (wszystkie motywy korzystają z tych samych zmiennych CSS).
- `src/app.js` — logika interfejsu: stan gry, plansza, sklep, mapa. Miejsca `/*ENGINE*/`, `/*I18N*/`, `/*STORY*/`, `/*MAP*/` wypełnia build.
- `src/shop.js` — zakup Premium: cena ze sklepu, zakup, przywracanie, zwroty i płatności oczekujące.
- `src/i18n.js` — teksty interfejsu w 15 językach.
- `src/story.js` — nazwy krain i zadań we wszystkich językach.
- `src/saga-kids.js`, `src/saga-fantasy.js`, `src/saga-cyber.js` — teksty fabuły trzech stylów z dialogami (obsada w `SAGA_CAST`).
- `src/saga.js` — łączy fabułę z grą (bez tekstów).
- `src/map.js` — mapy podróży: trasa, węzły, podpisy (SVG) na malowanym tle.
- `tools/paintmap.py` — maluje tła map (`www/maps/*.webp`) dla 3 stylów: `python3 tools/paintmap.py fantasy kids cyber` (numpy, pillow, scipy). Nowa kraina = nowy przepis w `fantasy_lands()`, `kids_lands()`, `cyber_lands()`.
- `src/detail.js`, `src/art-*.js` — starsze wektorowe szczegóły (zapas, gdy brak obrazu).
- `build.py` — składa wszystkie pliki `src/` w jeden plik: `www/index.html` (pełna aplikacja PWA) i `dist/sudokrok.html` (wersja do podglądu).
  - `python3 build.py` — wersja testowa z przyciskiem Admin.
  - `python3 build.py --release` — wersja do sklepu: `DEV = false`, bez przycisku Admin.
- `www/` — gotowa aplikacja: `index.html`, `manifest.json`, `sw.js` (offline), `icon.svg`.

## Uruchomienie
1. `python3 build.py`
2. `cd www && python3 -m http.server 8080`
3. Otwórz http://localhost:8080

## Aplikacja na telefon (Capacitor 9)
Projekt mobilny jest gotowy: foldery `android/` i `ios/`, plik `capacitor.config.json` (id aplikacji `pl.sudokuascent.app`).
Wymagania: Node.js 24+, Android Studio (Android), Mac z Xcode (iOS).

1. `npm install`
2. Po każdej zmianie gry: `npm run sync` (buduje `www/` i kopiuje do aplikacji). Przed wysyłką do sklepu: `npm run release` (wersja bez przycisku Admin).
3. Android: `npm run android` otwiera projekt w Android Studio. Tam Run (telefon przez USB) albo Build > Generate Signed App Bundle (plik .aab do Google Play).
4. iOS: `npm run ios` otwiera Xcode (tylko na Macu). Tam Run albo Product > Archive (App Store).
5. Zakup Premium: `src/shop.js` i wtyczka `@capgo/native-purchases`. W Play Console i App Store Connect utwórz jednorazowy (nieodnawialny, niezużywalny) produkt o id `premium`. Cenę podaje sklep.
6. GitHub Actions (`.github/workflows/android.yml`) buduje testowy plik APK przy każdym pull requeście i po scaleniu do `main`. Plik jest w zakładce Actions, w sekcji Artifacts.

Bez instalacji: wersję `www/` wgraj na dowolny serwer HTTPS. Na telefonie otwórz stronę i wybierz "Dodaj do ekranu głównego". Gra działa wtedy jak aplikacja, także offline.

Gra nie ma reklam, kont ani serwera. Postęp zostaje na urządzeniu, a czcionki są w `www/fonts/`. W wersji testowej zakup Premium jest symulowany, gdy sklep nie podaje produktu.
