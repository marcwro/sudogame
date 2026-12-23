# Sudoku Ascent: kontekst projektu

Ten plik pozwala kontynuować pracę w nowej rozmowie, bez historii poprzednich. Przeczytaj go przed pierwszą zmianą.
Stan sprawdzony w kodzie: 2026-12-22, commit `3af6297` (po PR #3). Jeśli ten plik i kod się różnią, prawdę mówi kod na gałęzi `main`.

## 1. Czym jest gra

- Sudoku w siedmiu rozmiarach, od 4×4 do 25×25, z pięcioma poziomami trudności.
- Wyróżnik: **Podróż**. Gracz idzie przez mapę siedmiu krain. Każde sudoku jest zadaniem w historii.
- Gracz wybiera jeden z trzech stylów. Styl zmienia mapę, fabułę i (oprócz Bajki) wygląd planszy.
- Inne tryby: Wyzwanie dnia (9×9, Średni, ta sama plansza dla wszystkich danego dnia) i gra swobodna.
- Interfejs ma 15 języków. Fabuła jest po polsku i angielsku. Pozostałe języki pokazują fabułę po angielsku.
- Cel: wydanie w Google Play i App Store, z jednym zakupem Premium (bez reklam). To także nauka tworzenia prostych gier i płatności, ale pracujemy jak nad produktem dla klientów.
- Dawna nazwa: „Sudokrok”. Została celowo w kluczu zapisu `sudokrok-v1` (zmiana skasuje postępy graczy). Jest też w nazwie pakietu npm i w nazwie pamięci podręcznej `www/sw.js`. Id aplikacji to od PR #3 `pl.sudokuascent.app`.

## 2. Stan na dziś

| Obszar | Stan |
| --- | --- |
| Rozgrywka, mapy, fabuła 3 stylów | Działa |
| Tłumaczenia interfejsu | Kompletne, ale maszynowe. Nie sprawdził ich native speaker |
| Zapis postępu | Tylko na urządzeniu (`localStorage`). Brak kont i serwera |
| Reklamy i zakupy | Brak reklam. Jeden zakup Premium przez sklep (`src/shop.js`, wtyczka `@capgo/native-purchases`). Wersja testowa symuluje zakup, gdy sklep nie podaje produktu. Prawdziwy zakup nie był jeszcze sprawdzony |
| Projekty Android i iOS (Capacitor 9) | Android 8+ (minSdk 26), iOS 16+. CI buduje testowy APK i niepodpisany AAB. Kompilacja na iOS i test na telefonie: jeszcze nie |
| Wersja aplikacji | Android 1.0 (versionCode 1), iOS 1.0 (build 1) |
| Testy automatyczne i CI | Brak testów. GitHub Actions (`.github/workflows/android.yml`) buduje aplikację Android |

## 3. Stałe zasady właściciela

Nie zmieniaj ich bez jego zgody.

**Wygląd**
1. Każda uwaga o wyglądzie dotyczy wszystkich krain i stylów, także przyszłych. Popraw wspólny generator, nie jedną krainę.
2. Kolor czerwony i jego odcienie oznaczają **tylko pomyłkę**. Nie używaj ich w motywach, scenach ani trybie kolorów.
3. Plansza **nigdy się nie przewija**. Zawsze mieści się na ekranie i jest kwadratem. Nie dodawaj powiększania ani minimalnej szerokości pola.
4. Mapy mają być realistyczne i szczegółowe, jak malowane. Trasa w każdej krainie jest inna.

**Rozgrywka**

5. Kolejna kraina otwiera się dopiero po tytule Mistrza poprzedniej, czyli po spełnieniu wymagań wszystkich pięciu zadań. Każda kraina zaczyna się od zadania 1.
6. Widok Admin pokazuje wszystko jako ukończone i pozwala kliknąć każdy element. Nie zmienia zapisanych postępów. Nie usuwaj go. Wersja do sklepu go ukrywa.

**Fabuła**

7. Historia zadania pojawia się **przed** sudoku.
8. Krainy tworzą jedną historię z satysfakcjonującym finałem. Morały mają być niebanalne.
9. Przy powtórce zadania nie pokazuj tej samej sceny. Pomiń ją albo pokaż nowe wydarzenie.
10. Co kilka poziomów pochwal gracza.
11. Przeplataj narrację i dialogi. Opisy mają być dłuższe, a dialogi ambitne. Inspiracja: Lem, Zajdel i inni polscy autorzy sci-fi. Teksty muszą być oryginalne.
12. W każdej krainie są bohaterowie, postacie poboczne i przeciwnik w zadaniu 5.
13. Zachowaj zmiany z PR #1: odpowiedzialność, naprawa szkód i zaufanie odbudowywane czynami. Skrzywdzeni nie muszą od razu wybaczać.

**Praca z kodem**

14. Źródłem prawdy jest gałąź `main` na GitHubie. Właściciel zmienia kod także innymi agentami. Przed każdą zmianą pobierz najnowszy kod.
15. Każda zmiana w grze trafia do tego repozytorium.

**Wydanie**

16. Gra nie zbiera danych graczy. Płatności obsługują sklepy. Szukamy rozwiązań z najmniejszą liczbą obowiązków prawnych.

## 4. Zasady gry w liczbach

Krainy (`WORLDS` w `src/engine.js`):

| Nr | Rozmiar | Nazwa w Bajce |
| --- | --- | --- |
| 1 | 4×4 | Ogródek |
| 2 | 6×6 | Łąka |
| 3 | 8×8 | Las |
| 4 | 9×9 | Miasteczko |
| 5 | 12×12 | Góry |
| 6 | 16×16 | Szczyt |
| 7 | 25×25 | Kosmos (wymaga Premium) |

Wymagania zadań (`REQ` w `src/app.js`):

| Zadanie | Plansze | Minimum gwiazdek |
| --- | --- | --- |
| 1. Bardzo łatwy | 2 | ★ |
| 2. Łatwy | 2 | ★★ |
| 3. Średni | 3 | ★★ |
| 4. Trudny | 3 | ★★★ |
| 5. Ekspert | 3 | ★★★ |

- Plansze 12×12 i większe wymagają o jedną planszę mniej.
- ★★★: bez błędów i bez podpowiedzi. ★★: najwyżej jedna podpowiedź i limit błędów z `ERR2` (od 1 do 6, zależnie od rozmiaru).
- Do postępu liczy się tylko Podróż.
- Start: 60 monet. Podpowiedź kosztuje 15 monet. W Premium jest darmowa.
- Generator dopuszcza tylko plansze z jednym rozwiązaniem. Poziomy 1–3 da się rozwiązać bez zgadywania, prostymi technikami.
- Skróty: Ctrl+N, Spacja lub N włączają notatki. W karcie Chrome Ctrl+N otwiera nowe okno, dlatego działa też Spacja.

## 5. Fabuła

| Styl (id) | Tytuł | Wartości | Główny konflikt |
| --- | --- | --- | --- |
| Bajka (`kids`) | Fin, Trybik i Zabieraczka | dobroć, dawanie, marzenia | Lisek Fin i robot Trybik odzyskują nasiona od Króla Gromadzisława |
| Fantasy (`fantasy`) | Kartografka i Pan Mgieł | własna wartość, mocne strony, wytrwałość | Lira ratuje mapę, z której Morwen (Pan Mgieł) wymazuje wioski |
| Cyberpunk (`cyber`) | Echo: Protokół Służby | najlepsze rozwiązanie, nieszablonowe myślenie, spryt | Echo i zespół odbierają maszyny AI Arbitrowi, mistrzowi Sudoku, aby znów służyły ludziom |

Przebieg w grze:
1. Pierwsza wizyta pokazuje pełną scenę. Powtórka pokazuje krótkie nowe wydarzenie i link do pełnej sceny.
2. Spełnienie wymagań zadania pokazuje jego skutek, który prowadzi do następnej sceny.
3. Pochwała pojawia się po zadaniach 2 i 4 oraz co trzecią wygraną w Podróży.
4. Tytuł Mistrza otwiera finał: dar, mocna strona gracza, scena i morał. Dary tworzą kolekcję „Skarby”.

Budowa pliku `src/saga-*.js`: najpierw `pl`, potem `en`. Styl ma `title`, `intro`, `end`, `again` (8 wydarzeń), `praise` (6 pochwał) i `lands` (7 krain). Kraina ma:
- `n` (mocna strona), `gift`, `icon`, `m` (morał), `intro`, `q` (5 zadań: „tytuł|opis”),
- `s` (5 scen), `w` (5 skutków), `fin` (finał).

Scena to lista par `[postać, tekst]`. `n` oznacza narratora. Postacie są w `SAGA_CAST`.

## 6. Gdzie co jest

| Plik | Zawartość |
| --- | --- |
| `src/app.html`, `src/style.css`, `src/app.js` | Znaczniki, style, logika interfejsu |
| `src/engine.js` | Generator i solvery, bez DOM |
| `src/i18n.js` | Teksty w 15 językach i ceny podglądowe wersji testowej (`PRICES`) |
| `src/saga-kids.js`, `src/saga-fantasy.js`, `src/saga-cyber.js` | Aktualna fabuła |
| `src/saga.js` | Łączy fabułę z grą. Bez tekstów |
| `src/shop.js` | Zakup Premium: cena ze sklepu, zakup, przywracanie, zwrot, płatność oczekująca |
| `src/story.js` | Nazwy krain i starsze teksty. `saga.js` zastępuje ich część |
| `src/map.js` | Mapy: trasy (`LAYOUT`), węzły, podpisy |
| `src/detail.js`, `src/art-*.js` | Starsza grafika wektorowa, zapas bez obrazu |
| `tools/paintmap.py`, `tools/geom.js` | Malowanie teł `www/maps/*.webp` pod trasy z `map.js` |
| `www/` | Zbudowana gra (PWA). `index.html` powstaje z `src/`. **Nie edytuj go ręcznie**. Czcionki z licencjami OFL są w `www/fonts/` |
| `android/`, `ios/`, `capacitor.config.json` | Aplikacje mobilne |

`src/app.html` to tylko szablon. Osobno nie działa. Całość składa `build.py`.

## 7. Budowanie i sprawdzanie

1. Zbuduj wersję testową: `python3 build.py`. Skrypt sprawdza też składnię JS, jeśli jest Node.js.
2. Uruchom: `cd www && python3 -m http.server 8080`, potem otwórz http://localhost:8080.
3. Zatwierdź razem `src/` i zbudowany `www/index.html`.

Wersja do sklepu: `npm install`, potem `npm run release`. Ustawia `DEV = false` i kopiuje grę do `android/` i `ios/`. Potem uruchom `python3 build.py`, aby nie zatwierdzić wersji sklepowej w `www/`.
`npm run android`, `npm run ios` i `npm run sync` budują wersję **testową** z przyciskiem Admin. Nie używaj ich tuż przed wysyłką do sklepu. Po `npm run release` otwórz projekt przez `npx cap open android` lub `npx cap open ios`.

Wymagania: Python 3, Node.js 24+, Android Studio dla Androida, Mac z Xcode dla iOS. Malowanie map wymaga `numpy`, `pillow` i `scipy`.

Po każdej zmianie sprawdź ręcznie lub w Playwright:
- brak błędów w konsoli, na telefonie (390×844) i komputerze (1280×800),
- plansze 4, 9, 16 i 25 są kwadratowe i nie przewijają się,
- wszystkie trzy style, po polsku i w innym języku,
- po zmianie silnika: jedno rozwiązanie dla wszystkich 35 kombinacji rozmiaru i poziomu.

Wynik z 2026-12-22, na commicie `cc79231` (przed PR #3): `www/index.html` zgadza się ze źródłami. 35 z 35 plansz miało jedno rozwiązanie. Plansze były kwadratowe, bez przewijania i bez błędów na obu ekranach. Wersja sklepowa ukrywała przycisk Admin. Tego dnia nie sprawdzono wszystkich stylów ani aplikacji mobilnych.

### Nowa kraina
Dodaj ją w: `WORLDS`, `MAX_NODES`, `THEMES`, `ERR2`, `scene()`, `LAYOUT`, każdym stylu i języku `saga-*.js`, `story.js`, nazwach `w` w `i18n.js`, przepisach w `paintmap.py` oraz `RASTER`. Potem wygeneruj tła.

## 8. Podjęte decyzje

- **Technologia:** jedna gra webowa i Capacitor. Ten sam kod działa w sieci, na Androidzie i iOS.
- **Rozmiary:** plansza 6×4 odpadła, bo sudoku musi być kwadratem.
- **Model zarobku (PR #3):** darmowa gra bez reklam i jednorazowe Premium (darmowe podpowiedzi i świat 25×25). Abonament „Klub”, paczki monet i reklamy usunięte. Bez własnego serwera: sklep na urządzeniu jest jedynym źródłem prawdy o zakupie.
- **Id aplikacji:** `pl.sudokuascent.app` (PR #3). Po publikacji nie można go zmienić.
- **Grafika map:** własny program zamiast Inkarnate, bo właściciel nie chciał płatnego planu z licencją komercyjną.
- **Kod:** podział na `app.html`, `style.css` i `app.js`. Gra nadal buduje się do jednego pliku.

## 9. Otwarte sprawy

**Decyzje właściciela**
1. Nagroda za ukończenie gry. Propozycje: imienny dyplom, złota mapa jako tapeta, sekretna kraina lub tryb Mistrza. Rekomendacja: dyplom.

**Przed wydaniem**
1. Utwórz produkt `premium` (jednorazowy, niezużywalny) w Play Console i App Store Connect. Sprawdź prawdziwy zakup: licencja testowa w Google Play, Sandbox w App Store.
2. Zbuduj aplikację na iOS (Mac z Xcode) i przetestuj obie aplikacje na prawdziwym telefonie.
3. Sprawdź tłumaczenia z native speakerem (także nowe teksty sklepu).
4. Opisz graczom, że Premium należy do konta w sklepie. Po zmianie konta może się wyłączyć. Gdy nie wróci samo, należy użyć „Przywróć zakup”. (Gra sprawdza zakup przy starcie i po każdym powrocie do niej. Na prawdziwym urządzeniu tego nie sprawdzono.)
5. Opcjonalnie w CI: przypięcie akcji do SHA i sprawdzenie, czy `www/index.html` zgadza się ze źródłami (uwagi z przeglądu PR #3).

Zrobione w PR #3 (22.12.2026): prawdziwy zakup Premium zamiast symulacji, usunięte reklamy, „Klub” i paczki monet, czcionki w aplikacji (gra nie łączy się z Google Fonts), nowe id aplikacji.

**Później:** fabuła w pozostałych 13 językach, dopracowanie pól w Ogródku i powtarzalnych bloków w Cyberpunku.

## 10. Jak zacząć nową rozmowę

W projekcie wystarczy napisać, co robimy dalej. Poza projektem wklej:

> Pracujemy nad grą z repozytorium https://github.com/marcwro/sudogame. Pobierz gałąź `main`, przeczytaj `KONTEKST.md` i `README.md`, a potem: [zadanie].

Po ważnej decyzji lub zmianie zaktualizuj ten plik w tym samym commicie.
