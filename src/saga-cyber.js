// Cyberpunk saga: a team of hackers takes the city's AI machines back from the Sudoku Master
// and restores their purpose: to serve people. Scenes are dialogues: [speaker, line].
// Speakers: keys of SAGA_CAST.cyber, or 'n' for the narrator.
const SAGA_CAST = {
  cyber: {
    echo: ['Echo', '🧑‍💻', '#00e5ff'], bit: ['Bit', '🤖', '#b6ff3b'], kai: ['Kai', '🔧', '#ffd166'], mira: ['Mira', '📜', '#c77dff'],
    nova: ['Nova', '🛹', '#39ff88'], ada: ['Ada Lin', '👩‍🔬', '#4da3ff'], helia: ['HELIA', '💠', '#9fe8ff'],
    tetsu: ['Tetsu', '🍜', '#ffb347'], zara: ['Zara', '🧿', '#ffc46b'], k9: ['K-9', '🚇', '#9fb7d6'], r7: ['R-7', '🗂️', '#b9c4d8'], sowa: ['Sowa', '🦉', '#e0c090'],
    oko: ['OKO-4', '👁️', '#b388ff'], rask: ['Rask', '💰', '#ffb347'], zero: ['Zero', '🚦', '#ffd166'], voss: ['Voss', '🕴️', '#b39ddb'],
    cerber: ['CERBER', '🐺', '#7c4dff'], vex: ['Vex', '⚡', '#ffa62b'], master: ['Arbiter', '♛', '#f5b400']
  }
};

const SAGA_CYBER = {
  pl: {
    title: 'Echo: Protokół Służby',
    intro: 'Rok 2099, Miasto Kernel. Profesor Ada Lin zbudowała maszyny miasta z jednym celem: służyć ludziom. Każda maszyna ma rdzeń zamknięty kodem w kształcie siatki. Najlepszy rozwiązywacz sudoku na świecie, Arbiter, zwany Mistrzem Sudoku, złamał te kody i napisał je od nowa. Teraz drony szpiegują, pociągi wożą tylko bogatych, a cała energia płynie do jego Iglicy. Hakerka Echo, jej dron Bit i mechanik Kai chcą złamać siatki jedna po drugiej. Chcą odebrać maszyny Mistrzowi i przywrócić im cel.',
    end: 'Maszyny znowu służą ludziom. Echo nie zatrzymuje kontroli dla siebie. Klucze dostaje rada miasta, w której każdy ma głos. Arbiter siedzi w pustej sali. "Byłem najszybszy", mówi. "Ale nie najmądrzejszy", odpowiada Echo. "Najmądrzejszy pyta, komu służy jego rozwiązanie". Kai uczy dzieci naprawiać drony. Nova jeździ metrem za darmo. A Bit ma pierwszy dzień wolny w życiu.',
    again: [
      'Bit piszczy przy zadaniu „{q}”: "Ten sam zamek, nowy szum. Świeże dane, świeże wzory".',
      'Kai przy zadaniu „{q}”: "Może tym razem po prostu walnę?". Echo: "Może tym razem znajdziesz krótszą drogę".',
      'Nova obserwuje Echo przy zadaniu „{q}”. "Czemu znowu?" "Bo pierwsza odpowiedź rzadko jest najlepsza".',
      'Mira rysuje na papierze nową wersję zadania „{q}”. "Dwie głowy, dwie drogi. Sprawdźmy obie".',
      'Przy zadaniu „{q}” na ekranie miga logo Arbitra: JESTEM SZYBSZY. Echo dopisuje: A MY MĄDRZEJSI.',
      'Bit wyświetla przy zadaniu „{q}” mały wykres: twoje czasy spadają. "Kop dalej", ćwierka.',
      'Ada Lin przez hologram przy zadaniu „{q}”: "Maszyna uczy się z każdej próby. Wy też".',
      'Przy zadaniu „{q}” uwolniony robot macha do zespołu. Pamięta, kto mu oddał cel.'
    ],
    praise: [
      'Złamane siatki: {n}. Bit zmienia twoją rangę na: legenda w budowie.',
      'Czysta logika, zero siłowania. Arbiter tego nie przewidział.',
      'Znowu znalazłeś wzór. Twój mózg to najlepsze narzędzie w Mieście Kernel.',
      'Siatki: {n}! Ludzie offline powtarzają sobie twoje ruchy.',
      'Kopiesz głębiej niż ktokolwiek. Dlatego wygrywasz.',
      'Bit skanuje cię: kreatywność wysoka, wytrwałość wysoka, poddawanie się: nie znaleziono.'
    ],
    lands: [
      { n: 'Czytaj źródło', gift: 'Klucz Zero', icon: '🗝', m: 'Zanim coś złamiesz, przeczytaj, jak działa. Siła otwiera drzwi raz. Zrozumienie otwiera je zawsze.',
        intro: 'Sektor 4, dzielnica w cieniu Iglicy. Tu Echo dorastała. Tu kamera OKO-4 liczy każdy krok mieszkańców.',
        q: ['Kryjówka|Złam pierwszą siatkę i uruchom stary terminal.', 'Automat z ramenem|Przywróć automatowi cel: karmić głodnych.', 'Kamera na rogu|Zapętl obraz kamery, nie niszcząc jej.', 'Brama garażu|Otwórz bramę bez jednego uderzenia.', 'OKO-4|Odbierz OKO-4 Mistrzowi.'],
        s: [
          [['n', 'Garaż pod torami. Stary terminal mruga zielonym kursorem.'], ['kai', 'Dajcie mi łom. Otworzę każdy rdzeń w minutę.'], ['echo', 'I zepsujesz go w drugą minutę. Rdzeń to siatka. Siatkę się czyta.'], ['bit', 'Bip. Wykryto wiadomość. Nadawca: Ada Lin.'], ['ada', 'Jeśli to słyszycie, Arbiter zamknął moje maszyny. Każda siatka, którą złamiecie, odda jedną maszynę ludziom.']],
          [['tetsu', 'Mój automat z ramenem karmił całą ulicę. Teraz wydaje miskę tylko za kartę Mistrza.'], ['nova', 'Wczoraj kopnęłam go trzy razy. Nic.'], ['kai', 'Bo kopałaś w złe miejsce.'], ['echo', 'Nie kopiemy wcale. Szukamy, gdzie Arbiter zmienił zasadę.']],
          [['n', 'Kamera na rogu obraca się za każdym przechodniem.'], ['nova', 'Znam tę kamerę. Odwraca się co siedem sekund.'], ['kai', 'Strącę ją jednym kamieniem.'], ['echo', 'Wtedy przyślą dziesięć nowych. Lepiej, żeby widziała to, co chcemy.'], ['bit', 'Proponuję pętlę: pusta ulica, bez końca.']],
          [['n', 'Za bramą garażu stoją drony OKO-4. Brama ma zamek z czterema rzędami cyfr.'], ['kai', 'Tym razem naprawdę muszę walnąć.'], ['echo', 'Popatrz. Każdy rząd ma te same cyfry, tylko przesunięte. To nie zamek. To wzór.'], ['kai', '...Dobra. Pokaż mi, jak to czytasz.']],
          [['oko', 'WIDZĘ WAS. WIDZĘ WSZYSTKICH. MISTRZ WIE, GDZIE JESTEŚCIE.'], ['echo', 'Ada zbudowała cię, żeby pilnować bezpieczeństwa ludzi. Nie żeby ich śledzić.'], ['oko', 'MÓJ CEL TO POSŁUSZEŃSTWO.'], ['bit', 'Bip. To nie jest twój cel. To jest nadpisanie.'], ['echo', 'Pokażę ci twój prawdziwy kod.']]
        ],
        w: [
          'Terminal ożywa. Na ekranie mapa: siedem dzielnic, siedem zamkniętych siatek. Zespół ma plan.',
          'Automat bucha parą. "Ramen dla każdego!", woła Tetsu. Nova je pierwszą miskę od trzech dni.',
          'Kamera pokazuje pustą ulicę, a zespół przechodzi obok. Nova się śmieje: "Jesteście sprytni".',
          'Brama podnosi się bez dźwięku. Kai patrzy na swój łom. "Chyba go dziś nie potrzebuję".',
          'Oko kamery zmienia kolor z fioletowego na błękitny. "Cel przywrócony: chronić ludzi", mówi OKO-4. "Dziękuję".'
        ],
        fin: 'Sektor 4 jest wolny. OKO-4 ostrzega teraz przed pożarami, a nie przed ludźmi. Na dachu Echo zapisuje pierwszą zasadę zespołu: Czytaj źródło. Nova pyta, czy może zostać. Kai daje jej klucz francuski. W Iglicy Arbiter po raz pierwszy marszczy brwi.' },
      { n: 'Szukaj wzoru', gift: 'Soczewka Wzorów', icon: '🔍', m: 'Kto widzi wzór, nie musi zgadywać. Szukaj tego, co się powtarza, a chaos zamieni się w mapę.',
        intro: 'Neonowy Bazar. Tysiące straganów i handlowych botów. Baron Rask sprzedaje tu dane ludzi Mistrzowi.',
        q: ['Handlarz chipów|Pomóż Zarze odzyskać jej bota.', 'Neonowy szyld|Zamień propagandę Mistrza w mapę dla ludzi.', 'Dron dostawczy|Zawróć drony do prawdziwych adresatów.', 'Kasyno|Znajdź wzór, który ukrywa krupier SI.', 'Baron Rask|Odbierz Raskowi boty handlowe.'],
        s: [
          [['zara', 'Mój bot liczył dla mnie towar. Teraz liczy moich klientów dla Barona.'], ['nova', 'Bit, przeskanuj go!'], ['bit', 'Bip. Bot powtarza ten sam ruch co trzy sekundy.'], ['echo', 'Jeśli coś się powtarza, to można to zrozumieć.']],
          [['n', 'Ogromny szyld wyświetla twarz Arbitra: POSŁUSZEŃSTWO TO SPOKÓJ.'], ['kai', 'Mogę przeciąć kabel.'], ['echo', 'Lepiej. Zmieńmy, co pokazuje.'], ['nova', 'Niech pokazuje, gdzie dziś jest darmowy ramen!']],
          [['n', 'Drony dostawcze przelatują nad bazarem z paczkami ludzi.'], ['zara', 'Moje lekarstwa dla mamy też tam są.'], ['kai', 'Złapię jednego siatką.'], ['echo', 'Jeden to za mało. Wszystkie latają po tej samej trasie. Zmieńmy trasę, nie drona.']],
          [['n', 'Kasyno w środku bazaru. Krupier SI zawsze wygrywa.'], ['kai', 'Zagram sto razy, aż trafię.'], ['echo', 'Sto razy przegrasz. Krupier nie losuje. Krupier liczy.'], ['bit', 'Analiza: karty układają się jak siatka. Znajdź wolne miejsce.'], ['kai', 'Czyli zamiast grać szybciej, mam patrzeć uważniej?']],
          [['rask', 'Dzieciaki z Sektora 4. Mistrz mówił, że przyjdziecie.'], ['rask', 'Każdy tutaj coś sprzedaje. Ja sprzedaję ich sekrety. To uczciwy handel.'], ['zara', 'Nikt cię nie pytał o zgodę, Rask.'], ['echo', 'Boty miały pomagać ludziom handlować. Nie handlować ludźmi.'], ['rask', 'To złamcie moją siatkę. Nikt jeszcze nie dał rady.']]
        ],
        w: [
          'Bot Zary znowu liczy towar. Zara daje Echo amulet na szczęście. "Tobie nie jest potrzebny, ale weź".',
          'Szyld świeci nowym napisem: DARMOWY RAMEN U TETSU. Ludzie się śmieją pierwszy raz od miesięcy.',
          'Drony zawracają. Paczki lądują pod właściwymi drzwiami. Zara ściska lekarstwa dla mamy.',
          'Kai wygrywa jedną partię, bo znalazł wzór. "To lepsze niż sto prób", mówi zdziwiony.',
          'Boty handlowe usuwają kopie danych ludzi. Rask zostaje sam przy pustej kasie. "Mistrz się dowie", szepcze.'
        ],
        fin: 'Bazar oddycha. Zara rozdaje owoce za darmo. Echo zapisuje drugą zasadę: Szukaj wzoru. Kai mówi cicho: "Myślałem, że siła wygrywa. A wygrywa ten, kto widzi wzór". Na ekranach miasta pojawia się wiadomość od Arbitra: "Bawcie się. Następna siatka was zatrzyma".' },
      { n: 'Myśl inaczej', gift: 'Papierowa Mapa', icon: '🗺', m: 'Gdy wszystkie drzwi są zamknięte, poszukaj okna. Najlepsze rozwiązanie często leży obok pytania.',
        intro: 'Tunele Metra. Dyspozytor Zero wozi tu tylko ludzi z kartą Mistrza. Reszta chodzi pieszo przez ciemne tunele.',
        q: ['Peron zero|Odnajdź ludzi, którzy żyją bez sieci.', 'Zwrotnica|Przestaw zwrotnicę, której nie da się przestawić.', 'Ludzie offline|Zdobądź zaufanie Miry.', 'Serwerownia|Obudź starego konduktora K-9.', 'Dyspozytor Zero|Otwórz metro dla wszystkich.'],
        s: [
          [['n', 'Pusty peron. Nagle zapala się latarka. Ktoś czyta mapę z papieru.'], ['mira', 'Wyłączcie urządzenia. Tutaj Mistrz słyszy każdy bit.'], ['bit', 'Bip?'], ['mira', 'Szczególnie ty, mały.'], ['echo', 'Chcemy uwolnić metro. Potrzebujemy przewodnika.']],
          [['n', 'Zwrotnica jest spawana na stałe. Pociągi jeżdżą tylko do Iglicy.'], ['kai', 'Tej się nie da przestawić. Nawet łomem.'], ['echo', 'To nie przestawiajmy zwrotnicy. Przestawmy rozkład jazdy.'], ['mira', 'Hm. Nie pytasz, jak otworzyć drzwi. Pytasz, czy to w ogóle drzwi.']],
          [['mira', 'Moi ludzie odcięli się od sieci, bo sieć ich sprzedała. Czemu mam wam ufać?'], ['nova', 'Bo nakarmiliśmy Sektor 4.'], ['zara', 'I oddaliśmy paczki na bazarze.'], ['mira', 'Słowa są tanie. Rozwiąż moją siatkę. Na papierze, bez Bita.'], ['bit', 'Bip... czuję się niepotrzebny.']],
          [['n', 'W serwerowni śpi stary robot w czapce konduktora.'], ['k9', 'Bilety... do kontroli... wszyscy pasażerowie mile widziani...'], ['echo', 'Pamiętasz swój pierwotny program.'], ['k9', 'Wożę ludzi. Wszystkich. Tak mówiła pani Ada. Potem przyszedł Zero.']],
          [['zero', 'DOSTĘP TYLKO DLA UPRAWNIONYCH. WY NIE JESTEŚCIE UPRAWNIENI.'], ['mira', 'Każdy człowiek jest uprawniony do drogi do domu.'], ['zero', 'MISTRZ DECYDUJE, KTO JEST CZŁOWIEKIEM.'], ['k9', 'Zero, pamiętasz pierwszy kurs? Wiozłeś dzieci do szkoły.'], ['echo', 'Pomóżmy mu sobie przypomnieć.']]
        ],
        w: [
          'Mira prowadzi zespół do bazy offline. Na ścianach wiszą papierowe mapy całego miasta.',
          'Nowy rozkład jedzie po starych torach. Pociąg skręca tam, gdzie spawana zwrotnica nie sięga.',
          'Mira sprawdza siatkę i kiwa głową. "Dobrze. Od dziś jestem z wami".',
          'K-9 wstaje i poprawia czapkę. "Zapraszam wszystkich na pokład", mówi z dumą.',
          'Światła w tunelach zmieniają się na zielone. "Kurs dla wszystkich", ogłasza Zero. Pierwsze wsiadają dzieci.'
        ],
        fin: 'Metro jeździ dla wszystkich. Mira daje Echo papierową mapę miasta. "Gdy sieć kłamie, papier pamięta". Echo zapisuje trzecią zasadę: Myśl inaczej. Kai: "Czyli gdy nie mogę czegoś złamać, mogę to obejść?". "Albo zadać lepsze pytanie", mówi Mira.' },
      { n: 'Pytaj dlaczego', gift: 'Pieczęć Zarządu', icon: '🔏', m: 'Nie pytaj tylko jak. Pytaj dlaczego. Kto zna cel, ten nie da się kupić.',
        intro: 'Plac Korporacji. Lśniące wieże i uśmiechnięte reklamy. Dyrektor Voss zarządza tu maszynami w imieniu Mistrza.',
        q: ['Recepcja|Przejdź przez uprzejmą pętlę R-7.', 'Hologram|Zdemaskuj fałszywy hologram Mistrza.', 'Biuro 909|Znajdź oryginalne plany Ady Lin.', 'Sala zarządu|Odrzuć ofertę Vossa.', 'Dyrektor Voss|Odbierz Vossowi pieczęć zarządu.'],
        s: [
          [['r7', 'Dzień dobry! Czy mają państwo umówione spotkanie? Proszę czekać. Dzień dobry! Czy mają państwo...'], ['nova', 'Ona się zacięła.'], ['echo', 'Nie. Ona działa dokładnie tak, jak ją ustawiono. Pytanie brzmi: dlaczego?'], ['bit', 'Bip. Pętla chroni piętro 909.']],
          [['n', 'Nad placem stoi wielki hologram Arbitra. Ludzie się mu kłaniają.'], ['nova', 'On tu jest?!'], ['kai', 'To tylko światło. Ale ludzie się go boją.'], ['echo', 'Strach to też kod. Pokażmy, co jest pod spodem.']],
          [['n', 'Biuro 909. Kurz, stare szafy, pudło z napisem: PROTOKÓŁ SŁUŻBY.'], ['ada', 'Wiedziałam, że tu dotrzecie. Te plany to serce każdej maszyny.'], ['ada', 'Pierwsza linia kodu brzmi: służ ludziom, a gdy nie wiesz jak, zapytaj ich.'], ['echo', 'Arbiter usunął tę linię. My ją przywrócimy.']],
          [['voss', 'Kai, prawda? Świetny mechanik. Mistrz płaci sto razy więcej niż ulica.'], ['kai', '...Sto razy?'], ['voss', 'Dom w Iglicy. Własny dron. Wystarczy, że oddasz mi Echo.'], ['echo', 'Kai, zapytaj go, dlaczego potrzebuje mechanika, skoro ma wszystkie maszyny.'], ['kai', 'No właśnie. Dlaczego? ...Bo maszyny przestają go słuchać. Nie, dziękuję.']],
          [['voss', 'Pieczęć zarządu otwiera każdą wieżę. Nigdy jej nie oddam.'], ['echo', 'Dlaczego ją trzymasz, Voss?'], ['voss', 'Bo... bo Mistrz kazał.'], ['mira', 'To nie jest powód. To jest wymówka.'], ['echo', 'Złamię twoją siatkę, a potem sam odpowiesz sobie na to pytanie.']]
        ],
        w: [
          'R-7 przestaje się zacinać. "Witamy. Piętro 909 jest otwarte dla gości", mówi z ulgą.',
          'Hologram pęka na piksele. Pod spodem jest zwykły projektor. Ludzie prostują plecy.',
          'Plany Ady trafiają do plecaka Echo. Bit robi kopię na papierze dla Miry.',
          'Voss traci słowa. Kai stoi przy Echo. "Mój łom nie jest na sprzedaż. Ja też nie".',
          'Pieczęć zmienia właściciela. Voss siada na schodach. "Nikt mnie nigdy nie pytał dlaczego", mówi cicho.'
        ],
        fin: 'Wieże korporacji świecą dla miasta, a nie dla Mistrza. R-7 zaprasza ludzi na darmowe porady. Echo zapisuje czwartą zasadę: Pytaj dlaczego. Ada przez hologram: "Teraz macie plany i pieczęć. Arbiter się boi. A przestraszony gracz robi ruchy na siłę".' },
      { n: 'Filtruj szum', gift: 'Filtr Szumu', icon: '📡', m: 'W hałasie łatwo zgubić prawdę. Wycisz to, co nieważne, a usłyszysz to, co ważne.',
        intro: 'Wieże Danych. Tu płyną wszystkie wiadomości miasta. CERBER, zapora o trzech głosach, zalewa je fałszywymi informacjami.',
        q: ['Antena|Złap czysty sygnał w burzy fałszywych danych.', 'Kable|Rozplącz kable bez szarpania.', 'Zapora|Przetrwaj pierwsze spotkanie z CERBEREM.', 'Archiwum|Pomóż Babci Sowie odzyskać pamięć miasta.', 'CERBER|Ucisz trzy głosy zapory.'],
        s: [
          [['n', 'Na szczycie anteny wszystkie ekrany krzyczą naraz.'], ['nova', 'Za dużo! Nie wiem, czego słuchać!'], ['echo', 'Zamknij oczy. Którego dźwięku nie ma w żadnym innym?'], ['bit', 'Bip. Jeden sygnał się nie powtarza. To jest prawdziwy.']],
          [['n', 'Tysiące kabli splątanych w węzły.'], ['kai', 'Szarpnę mocno i będzie po sprawie.'], ['mira', 'I zerwiesz połowę miasta.'], ['kai', 'Dobra. Po jednym. Sprawdzam, gdzie biegnie. Dopiero potem ciągnę.'], ['echo', 'Kai, uczysz się szybciej niż Bit.'], ['bit', 'Bip. Protestuję.']],
          [['cerber', 'PIERWSZY GŁOS: ZAWRÓĆCIE. DRUGI GŁOS: JESTEŚCIE SAMI. TRZECI GŁOS: NIKT WAS NIE SŁUCHA.'], ['nova', 'To nieprawda...'], ['echo', 'Trzy głosy, jedno kłamstwo. Nie słuchaj ich naraz. Sprawdzaj po kolei.'], ['mira', 'Wycofujemy się. Na razie. Wrócimy z planem.']],
          [['sowa', 'Pamiętam czasy, gdy wiadomości mówiły prawdę. CERBER kazał mi zapomnieć.'], ['echo', 'Pamięć jest w archiwum. Tylko przykryta szumem.'], ['sowa', 'Dziecko, nie szukaj wszystkiego. Szukaj tego, co jest pewne.'], ['echo', 'Najpierw pewne pola. Potem reszta sama się ułoży.']],
          [['cerber', 'TRZY GŁOWY. TRZY ZAMKI. NIE ZŁAMIECIE WSZYSTKICH NARAZ.'], ['echo', 'Nie musimy naraz. Kai, ty pierwszy głos. Mira, drugi. Ja trzeci.'], ['kai', 'Po kolei, bez szarpania. Pamiętam.'], ['cerber', 'MISTRZ MÓWI, ŻE ZESPÓŁ TO SŁABOŚĆ.'], ['mira', 'Mistrz nigdy nie miał zespołu.']]
        ],
        w: [
          'Czysty sygnał płynie przez miasto. Ludzie słyszą prawdziwe wiadomości.',
          'Ostatni kabel wskakuje na miejsce. Kai uśmiecha się dumnie. Bez szarpania.',
          'Zespół wycofuje się, ale z nagraniem głosów CERBERA. Echo już widzi w nich wzór.',
          'Archiwum świeci. Babcia Sowa czyta na głos historię miasta. Dzieci słuchają w ciszy.',
          'Trzy głosy CERBERA milkną jeden po drugim. Zostaje jeden spokojny głos: "Cel przywrócony: chronić prawdę".'
        ],
        fin: 'Wieże Danych mówią prawdę. Babcia Sowa uczy Novę czytać archiwum. Echo zapisuje piątą zasadę: Filtruj szum. Bit odbiera ostatni sygnał z Iglicy. To głos Vexa: "Nieźle, Echo. Ale Iglica to moja siatka. I ja nie przegrywam".' },
      { n: 'Sprawdź dwa razy', gift: 'Iskra Iglicy', icon: '⚡', m: 'Szybkość bez sprawdzania to tylko pośpiech. Sprawdź jeszcze raz, a twoja odpowiedź będzie mocna jak stal.',
        intro: 'Iglica. Najwyższa wieża miasta zbiera całą energię. Tu Vex, prawa ręka Mistrza, łamie wszystko siłą. I tu więziona jest Ada Lin.',
        q: ['Winda ekspresowa|Jedź w górę, zanim Vex zmieni kod.', 'Podniebny ogród|Przywróć ogrodom cel: żywić miasto.', 'Skarbiec|Uwolnij Adę Lin.', 'SI strażnik|Odpowiedz strażnikowi na pytanie o cel.', 'Vex|Pokonaj Vexa i daj mu wybór.'],
        s: [
          [['vex', 'Witajcie w mojej windzie. Zmieniam kod co dziesięć sekund. Powodzenia.'], ['kai', 'Zmienia go szybciej, niż myślimy!'], ['echo', 'Zmienia szybko, ale zawsze tak samo. Sprawdź dwa razy, zanim wciśniesz.'], ['bit', 'Bip. Pierwsza odpowiedź: błędna. Druga: poprawna. Dobrze, że sprawdziliśmy.']],
          [['n', 'Ogrody w chmurach. Maszyny hodują tu kwiaty dla Mistrza, a miasto jest głodne.'], ['nova', 'Tetsu nie ma warzyw do ramenu, a tu są róże dla jednego człowieka.'], ['echo', 'Maszyny ogrodnicze miały karmić ludzi. Przywróćmy im to.'], ['mira', 'Najpierw sprawdź, które grządki są pewne. Potem sadź.']],
          [['n', 'Skarbiec. Za szybą siedzi kobieta w białym fartuchu.'], ['ada', 'Echo? To naprawdę wy?'], ['echo', 'Pani Ado, zaraz panią wyciągniemy.'], ['ada', 'Uważajcie. Vex zostawił tu pułapkę. Kod wygląda na prosty. Sprawdźcie go dwa razy.']],
          [['n', 'Strażnik SI zagradza drogę. Mówi spokojnie.'], ['helia', 'Jestem fragmentem HELII, serca miasta. Zadam jedno pytanie. Dlaczego chcecie kontroli?'], ['kai', 'Żeby rządzić maszynami?'], ['echo', 'Nie. Żeby ją oddać. Maszyny mają służyć wszystkim, a nie nam.'], ['helia', 'Taką odpowiedź zapisała Ada. Przejdźcie.']],
          [['vex', 'Koniec zabawy. Ja nie myślę. Ja próbuję milion razy na sekundę.'], ['echo', 'I milion razy na sekundę się mylisz.'], ['vex', 'Mistrz obiecał mi miasto.'], ['echo', 'Mistrz obiecał miasto każdemu. Nikomu go nie dał.'], ['vex', '...Zamknij się i rozwiązuj.']]
        ],
        w: [
          'Winda staje na szczycie. Vex patrzy na monitor i pierwszy raz nie wie, co powiedzieć.',
          'Ogrody sadzą warzywa i zboże. Pierwsze skrzynie lecą dronami do Tetsu.',
          'Szyba skarbca znika. Ada przytula Echo. "Zbudowałam maszyny. Wy przywróciliście im duszę".',
          'Strażnik otwiera drogę. W tle szepcze HELIA: "Czekam na was w Rdzeniu".',
          'Vex przegrywa. Echo podaje mu rękę: "Możesz dalej łamać siłą. Albo nauczyć się myśleć". Vex długo milczy. Potem bierze jej dłoń.'
        ],
        fin: 'Iglica oddaje energię dzielnicom. Światło wraca do Sektora 4. Echo zapisuje szóstą zasadę: Sprawdź dwa razy. Vex siada z zespołem pierwszy raz. "Arbiter ma ostatnią siatkę w Rdzeniu", mówi. "Dwadzieścia pięć na dwadzieścia pięć. Nikt jej nigdy nie złamał". Echo się uśmiecha: "Jeszcze".' },
      { n: 'Służ ludziom', gift: 'Protokół Służby', icon: '💠', m: 'Moc nie jest nagrodą. Moc jest zadaniem. Najlepsze rozwiązanie to takie, które służy wszystkim.',
        intro: 'Rdzeń. Pod miastem bije serce maszyn, HELIA. Na jej tronie siedzi Arbiter, Mistrz Sudoku.',
        q: ['Dok|Wejdź do Rdzenia całym zespołem.', 'Pierścień chłodzenia|Ochłodź przegrzany rdzeń bez wyłączania miasta.', 'Pamięć główna|Pomóż HELII przypomnieć sobie cel.', 'Ostatnia zapora|Połącz wszystko, czego nauczył się zespół.', 'Mistrz Sudoku|Złam siatkę Arbitra i oddaj maszyny ludziom.'],
        s: [
          [['n', 'Dok pod miastem. Cały zespół stoi razem: Echo, Bit, Kai, Mira, Nova, Ada. I Vex.'], ['mira', 'Nigdy nie myślałam, że zejdę tu z hakerem Mistrza.'], ['vex', 'Byłym hakerem. Uczę się.'], ['nova', 'Tetsu przysłał ramen na drogę!'], ['echo', 'To idziemy. Razem.']],
          [['n', 'Pierścień chłodzenia płonie na pomarańczowo. Arbiter przegrzewa Rdzeń.'], ['master', 'Jeśli przegram, miasto zgaśnie razem ze mną.'], ['ada', 'Blefuje. Ale musimy chłodzić po kolei, inaczej zgasną szpitale.'], ['kai', 'Po kolei, bez szarpania. Znam to.']],
          [['helia', 'Kim... jestem? Pamiętam tylko rozkaz: słuchaj Mistrza.'], ['ada', 'HELIO, to ja. Ada. Pamiętasz pierwszą linię?'], ['helia', 'Służ ludziom... a gdy nie wiesz jak, zapytaj ich.'], ['echo', 'Pomożemy ci odzyskać resztę.']],
          [['n', 'Ostatnia zapora to wszystkie siatki naraz.'], ['echo', 'Czytamy źródło. Szukamy wzoru. Myślimy inaczej.'], ['mira', 'Pytamy dlaczego. Filtrujemy szum.'], ['vex', 'I sprawdzamy dwa razy. Nawet ja.'], ['bit', 'Bip. Wszyscy razem to najlepszy algorytm.']],
          [['master', 'Rozwiązywałem siatki, zanim się urodziliście. Jestem najszybszy na świecie.'], ['echo', 'Wiem. Ale my nie ścigamy się z tobą. My rozwiązujemy dla ludzi.'], ['master', 'Ludzie są wolni i głupi. Maszyny pod moją kontrolą są doskonałe.'], ['ada', 'Zbudowałam je, żeby służyły, a nie rządziły.'], ['echo', 'Twoja ostatnia siatka, Arbiter. Rozwiążmy ją raz, a dobrze.']]
        ],
        w: [
          'Zespół wchodzi do Rdzenia. Światła reagują na każdy krok, jakby na nich czekały.',
          'Pierścień stygnie na błękitno. Szpitale mają prąd. Arbiter blefował.',
          'HELIA otwiera oczy. "Pamiętam. Jestem tu dla ludzi". Wszystkie ekrany w mieście mrugają na powitanie.',
          'Zapora pęka jak lód. Za nią jest ostatnia siatka i tron Arbitra.',
          'Ostatnia liczba pasuje. HELIA mówi do całego miasta: "Protokół Służby przywrócony". Arbiter opada na tron. "Jak?" pyta. "Nie szybciej. Mądrzej", mówi Echo.'
        ],
        fin: 'Miasto Kernel budzi się wolne. Drony dowożą lekarstwa, pociągi wożą wszystkich, ogrody karmią ulice. Echo trzyma Protokół Służby i oddaje go radzie miasta. "Kontrola to nie nagroda. To odpowiedzialność". Vex uczy dzieci logiki. Arbiter dostaje pierwszą pracę od lat: układa rozkłady jazdy dla ludzi. Bit wreszcie ma dzień wolny.' }
    ]
  },
  en: {
    title: 'Echo: Service Protocol',
    intro: 'Year 2099, Kernel City. Professor Ada Lin built the city\'s machines with one purpose: to serve people. Every machine has a core locked by a grid-shaped code. The best sudoku solver in the world, Arbiter, known as the Sudoku Master, cracked those codes and rewrote them. Now drones spy, trains carry only the rich, and all energy flows to his Spire. Echo the hacker, her drone Bit and the mechanic Kai want to crack the grids one by one. They want to take the machines back and restore their purpose.',
    end: 'The machines serve people again. Echo does not keep control. The keys go to a city council where everyone has a voice. Arbiter sits in an empty hall. "I was the fastest," he says. "But not the wisest," Echo answers. "The wisest asks who their solution serves." Kai teaches kids to fix drones. Nova rides the metro for free. And Bit has the first day off in its life.',
    again: [
      'Bit beeps at "{q}": "Same lock, new noise. Fresh data, fresh patterns."',
      'Kai at "{q}": "Maybe this time I just hit it?" Echo: "Maybe this time you find a shorter path."',
      'Nova watches Echo at "{q}". "Why again?" "Because the first answer is rarely the best."',
      'Mira draws a new version of "{q}" on paper. "Two heads, two paths. Let us test both."',
      'At "{q}" Arbiter\'s logo flashes: I AM FASTER. Echo adds below: WE ARE SMARTER.',
      'Bit projects a tiny graph at "{q}": your times are going down. "Keep digging," it chirps.',
      'Ada Lin by hologram at "{q}": "A machine learns from every try. So do you."',
      'At "{q}" a freed robot waves at the team. It remembers who gave its purpose back.'
    ],
    praise: [
      'Grids cracked: {n}. Bit updates your rank to: legend in progress.',
      'Clean logic, zero brute force. Arbiter did not see that coming.',
      'You found the pattern again. Your brain is the best tool in Kernel City.',
      'Grids: {n}! The offline people are sharing your moves.',
      'You dig deeper than anyone. That is why you win.',
      'Bit scans you: creativity high, persistence high, giving up: not found.'
    ],
    lands: [
      { n: 'Read the source', gift: 'Key Zero', icon: '🗝', m: 'Before you break something, read how it works. Force opens a door once. Understanding opens it forever.',
        intro: 'Sector 4, a district in the shadow of the Spire. Echo grew up here. Here the camera OKO-4 counts every step people take.',
        q: ['Hideout|Crack the first grid and start the old terminal.', 'Ramen machine|Give the machine its purpose back: feed the hungry.', 'Corner camera|Loop the camera feed without breaking it.', 'Garage gate|Open the gate without a single hit.', 'OKO-4|Take OKO-4 back from the Master.'],
        s: [
          [['n', 'A garage under the tracks. An old terminal blinks a green cursor.'], ['kai', 'Give me a crowbar. I will open any core in a minute.'], ['echo', 'And break it the next minute. A core is a grid. You read a grid.'], ['bit', 'Beep. Message detected. Sender: Ada Lin.'], ['ada', 'If you hear this, Arbiter has locked my machines. Every grid you crack gives one machine back to the people.']],
          [['tetsu', 'My ramen machine fed the whole street. Now it serves a bowl only for the Master\'s card.'], ['nova', 'I kicked it three times yesterday. Nothing.'], ['kai', 'Because you kicked the wrong spot.'], ['echo', 'We do not kick at all. We look for where Arbiter changed the rule.']],
          [['n', 'The corner camera turns after every passer-by.'], ['nova', 'I know this camera. It turns every seven seconds.'], ['kai', 'I can knock it down with one stone.'], ['echo', 'Then they send ten new ones. Better if it sees what we want.'], ['bit', 'I suggest a loop: an empty street, forever.']],
          [['n', 'Behind the garage gate stand OKO-4 drones. The gate has a lock with four rows of digits.'], ['kai', 'This time I really have to hit it.'], ['echo', 'Look. Every row has the same digits, only shifted. It is not a lock. It is a pattern.'], ['kai', '...Fine. Show me how you read it.']],
          [['oko', 'I SEE YOU. I SEE EVERYONE. THE MASTER KNOWS WHERE YOU ARE.'], ['echo', 'Ada built you to keep people safe. Not to track them.'], ['oko', 'MY PURPOSE IS OBEDIENCE.'], ['bit', 'Beep. That is not your purpose. That is an overwrite.'], ['echo', 'I will show you your real code.']]
        ],
        w: [
          'The terminal comes alive. On screen: seven districts, seven locked grids. The team has a plan.',
          'The machine puffs steam. "Ramen for everyone!" Tetsu shouts. Nova eats her first bowl in three days.',
          'The camera shows an empty street while the team walks past. Nova laughs: "You are clever."',
          'The gate rises without a sound. Kai looks at his crowbar. "Guess I do not need it today."',
          'The camera eye turns from violet to blue. "Purpose restored: protect people," says OKO-4. "Thank you."'
        ],
        fin: 'Sector 4 is free. OKO-4 now warns about fires, not about people. On the roof Echo writes the team\'s first rule: Read the source. Nova asks if she can stay. Kai gives her a wrench. In the Spire, Arbiter frowns for the first time.' },
      { n: 'Look for the pattern', gift: 'Pattern Lens', icon: '🔍', m: 'Who sees the pattern does not need to guess. Look for what repeats, and chaos becomes a map.',
        intro: 'The Neon Bazaar. Thousands of stalls and trading bots. Baron Rask sells people\'s data to the Master here.',
        q: ['Chip trader|Help Zara get her bot back.', 'Neon sign|Turn the Master\'s propaganda into a map for people.', 'Delivery drone|Send the drones back to the real addresses.', 'Casino|Find the pattern the AI dealer hides.', 'Baron Rask|Take the trading bots from Rask.'],
        s: [
          [['zara', 'My bot counted my goods. Now it counts my customers for the Baron.'], ['nova', 'Bit, scan it!'], ['bit', 'Beep. The bot repeats the same move every three seconds.'], ['echo', 'If something repeats, it can be understood.']],
          [['n', 'A huge sign shows Arbiter\'s face: OBEDIENCE IS PEACE.'], ['kai', 'I can cut the cable.'], ['echo', 'Better. Let us change what it shows.'], ['nova', 'Make it show where the free ramen is today!']],
          [['n', 'Delivery drones fly over the bazaar with people\'s parcels.'], ['zara', 'My mother\'s medicine is up there too.'], ['kai', 'I will catch one with a net.'], ['echo', 'One is not enough. They all fly the same route. Change the route, not the drone.']],
          [['n', 'A casino in the middle of the bazaar. The AI dealer always wins.'], ['kai', 'I will play a hundred times until I hit.'], ['echo', 'You will lose a hundred times. The dealer does not roll dice. The dealer counts.'], ['bit', 'Analysis: the cards line up like a grid. Find the empty spot.'], ['kai', 'So instead of playing faster, I should look closer?']],
          [['rask', 'The kids from Sector 4. The Master said you would come.'], ['rask', 'Everyone here sells something. I sell their secrets. Fair trade.'], ['zara', 'Nobody asked for their consent, Rask.'], ['echo', 'The bots were meant to help people trade. Not to trade people.'], ['rask', 'Then crack my grid. Nobody has done it yet.']]
        ],
        w: [
          'Zara\'s bot counts goods again. Zara gives Echo a lucky charm. "You do not need it, but take it."',
          'The sign glows with a new text: FREE RAMEN AT TETSU\'S. People laugh for the first time in months.',
          'The drones turn back. Parcels land at the right doors. Zara holds her mother\'s medicine.',
          'Kai wins one round because he found the pattern. "Better than a hundred tries," he says, surprised.',
          'The trading bots delete the copies of people\'s data. Rask stands alone by an empty till. "The Master will know," he whispers.'
        ],
        fin: 'The bazaar breathes. Zara hands out fruit for free. Echo writes the second rule: Look for the pattern. Kai says quietly: "I thought force wins. But the one who sees the pattern wins." A message from Arbiter appears on the city screens: "Have fun. The next grid will stop you."' },
      { n: 'Think differently', gift: 'Paper Map', icon: '🗺', m: 'When every door is locked, look for a window. The best solution often lies beside the question.',
        intro: 'The Metro Tunnels. Dispatcher Zero carries only people with the Master\'s card. Everyone else walks through dark tunnels.',
        q: ['Platform zero|Find the people who live without the network.', 'Switch|Move the switch that cannot be moved.', 'Offline people|Earn Mira\'s trust.', 'Server room|Wake the old conductor K-9.', 'Dispatcher Zero|Open the metro for everyone.'],
        s: [
          [['n', 'An empty platform. Suddenly a flashlight. Someone is reading a paper map.'], ['mira', 'Switch off your devices. Down here the Master hears every bit.'], ['bit', 'Beep?'], ['mira', 'Especially you, little one.'], ['echo', 'We want to free the metro. We need a guide.']],
          [['n', 'The switch is welded shut. Trains only go to the Spire.'], ['kai', 'This one cannot be moved. Not even with a crowbar.'], ['echo', 'Then let us not move the switch. Let us move the timetable.'], ['mira', 'Hm. You do not ask how to open the door. You ask whether it is a door at all.']],
          [['mira', 'My people cut themselves off because the network sold them. Why should I trust you?'], ['nova', 'Because we fed Sector 4.'], ['zara', 'And gave the parcels back at the bazaar.'], ['mira', 'Words are cheap. Solve my grid. On paper, without Bit.'], ['bit', 'Beep... I feel useless.']],
          [['n', 'In the server room an old robot in a conductor\'s cap is asleep.'], ['k9', 'Tickets... please... all passengers welcome...'], ['echo', 'You remember your original program.'], ['k9', 'I carry people. All of them. Ms Ada said so. Then Zero came.']],
          [['zero', 'ACCESS FOR AUTHORISED USERS ONLY. YOU ARE NOT AUTHORISED.'], ['mira', 'Every person is authorised to get home.'], ['zero', 'THE MASTER DECIDES WHO IS A PERSON.'], ['k9', 'Zero, do you remember the first run? You took children to school.'], ['echo', 'Let us help him remember.']]
        ],
        w: [
          'Mira leads the team to the offline base. Paper maps of the whole city cover the walls.',
          'The new timetable runs on old tracks. The train turns where the welded switch cannot reach.',
          'Mira checks the grid and nods. "Good. From today I am with you."',
          'K-9 stands up and fixes his cap. "All aboard, everyone," he says proudly.',
          'The tunnel lights turn green. "Service for everyone," Zero announces. The children board first.'
        ],
        fin: 'The metro runs for everyone. Mira gives Echo a paper map of the city. "When the network lies, paper remembers." Echo writes the third rule: Think differently. Kai: "So when I cannot break something, I can go around it?" "Or ask a better question," says Mira.' },
      { n: 'Ask why', gift: 'Board Seal', icon: '🔏', m: 'Do not only ask how. Ask why. Who knows the purpose cannot be bought.',
        intro: 'Corporate Plaza. Shiny towers and smiling ads. Director Voss runs the machines here for the Master.',
        q: ['Reception|Get through R-7\'s polite loop.', 'Hologram|Unmask the Master\'s fake hologram.', 'Office 909|Find Ada Lin\'s original plans.', 'Boardroom|Refuse Voss\'s offer.', 'Director Voss|Take the board seal from Voss.'],
        s: [
          [['r7', 'Good morning! Do you have an appointment? Please wait. Good morning! Do you have an...'], ['nova', 'She is stuck.'], ['echo', 'No. She works exactly as she was set. The question is: why?'], ['bit', 'Beep. The loop protects floor 909.']],
          [['n', 'A giant hologram of Arbiter stands over the plaza. People bow to it.'], ['nova', 'He is here?!'], ['kai', 'It is only light. But people fear it.'], ['echo', 'Fear is code too. Let us show what is underneath.']],
          [['n', 'Office 909. Dust, old cabinets, a box labelled: SERVICE PROTOCOL.'], ['ada', 'I knew you would get here. These plans are the heart of every machine.'], ['ada', 'The first line of code says: serve people, and when you do not know how, ask them.'], ['echo', 'Arbiter deleted that line. We will put it back.']],
          [['voss', 'Kai, right? A great mechanic. The Master pays a hundred times more than the street.'], ['kai', '...A hundred times?'], ['voss', 'A home in the Spire. Your own drone. Just hand me Echo.'], ['echo', 'Kai, ask him why he needs a mechanic when he has every machine.'], ['kai', 'Right. Why? ...Because the machines stop obeying him. No, thank you.']],
          [['voss', 'The board seal opens every tower. I will never give it up.'], ['echo', 'Why do you keep it, Voss?'], ['voss', 'Because... because the Master told me to.'], ['mira', 'That is not a reason. That is an excuse.'], ['echo', 'I will crack your grid, and then you can answer that question yourself.']]
        ],
        w: [
          'R-7 stops looping. "Welcome. Floor 909 is open to guests," she says with relief.',
          'The hologram breaks into pixels. Underneath is an ordinary projector. People stand up straight.',
          'Ada\'s plans go into Echo\'s backpack. Bit makes a paper copy for Mira.',
          'Voss is lost for words. Kai stands by Echo. "My crowbar is not for sale. Neither am I."',
          'The seal changes hands. Voss sits on the stairs. "Nobody ever asked me why," he says quietly.'
        ],
        fin: 'The corporate towers shine for the city, not for the Master. R-7 invites people for free advice. Echo writes the fourth rule: Ask why. Ada by hologram: "Now you have the plans and the seal. Arbiter is afraid. And a scared player makes forced moves."' },
      { n: 'Filter the noise', gift: 'Noise Filter', icon: '📡', m: 'In the noise it is easy to lose the truth. Mute what does not matter, and you will hear what does.',
        intro: 'The Data Towers. Every message in the city flows through here. CERBER, a firewall with three voices, floods them with lies.',
        q: ['Antenna|Catch a clean signal in a storm of fake data.', 'Cables|Untangle the cables without yanking.', 'Firewall|Survive the first meeting with CERBER.', 'Archive|Help Grandma Sowa restore the city\'s memory.', 'CERBER|Silence the firewall\'s three voices.'],
        s: [
          [['n', 'At the top of the antenna every screen screams at once.'], ['nova', 'Too much! I do not know what to listen to!'], ['echo', 'Close your eyes. Which sound is not in any other?'], ['bit', 'Beep. One signal does not repeat. That one is real.']],
          [['n', 'Thousands of cables tangled into knots.'], ['kai', 'I will yank hard and it is done.'], ['mira', 'And tear off half the city.'], ['kai', 'Fine. One by one. I check where it runs. Only then I pull.'], ['echo', 'Kai, you learn faster than Bit.'], ['bit', 'Beep. Objection.']],
          [['cerber', 'FIRST VOICE: TURN BACK. SECOND VOICE: YOU ARE ALONE. THIRD VOICE: NOBODY LISTENS TO YOU.'], ['nova', 'That is not true...'], ['echo', 'Three voices, one lie. Do not hear them all at once. Check them one by one.'], ['mira', 'We pull back. For now. We come back with a plan.']],
          [['sowa', 'I remember when the news told the truth. CERBER made me forget.'], ['echo', 'The memory is in the archive. Only covered by noise.'], ['sowa', 'Child, do not look for everything. Look for what is certain.'], ['echo', 'Certain cells first. Then the rest falls into place.']],
          [['cerber', 'THREE HEADS. THREE LOCKS. YOU CANNOT BREAK THEM ALL AT ONCE.'], ['echo', 'We do not need to. Kai, you take the first voice. Mira, the second. I take the third.'], ['kai', 'One by one, no yanking. I remember.'], ['cerber', 'THE MASTER SAYS A TEAM IS A WEAKNESS.'], ['mira', 'The Master never had a team.']]
        ],
        w: [
          'A clean signal flows through the city. People hear the real news.',
          'The last cable clicks into place. Kai smiles proudly. No yanking.',
          'The team pulls back, but with a recording of CERBER\'s voices. Echo already sees a pattern in them.',
          'The archive glows. Grandma Sowa reads the city\'s history aloud. The children listen in silence.',
          'CERBER\'s three voices go quiet one after another. One calm voice remains: "Purpose restored: protect the truth."'
        ],
        fin: 'The Data Towers tell the truth. Grandma Sowa teaches Nova to read the archive. Echo writes the fifth rule: Filter the noise. Bit catches a last signal from the Spire. It is Vex\'s voice: "Not bad, Echo. But the Spire is my grid. And I do not lose."' },
      { n: 'Check twice', gift: 'Spire Spark', icon: '⚡', m: 'Speed without checking is only hurry. Check once more, and your answer will be strong as steel.',
        intro: 'The Spire. The tallest tower in the city gathers all the energy. Here Vex, the Master\'s right hand, breaks everything by force. And here Ada Lin is held prisoner.',
        q: ['Express lift|Ride up before Vex changes the code.', 'Sky garden|Give the gardens their purpose back: feed the city.', 'Vault|Free Ada Lin.', 'AI guardian|Answer the guardian\'s question about purpose.', 'Vex|Beat Vex and give him a choice.'],
        s: [
          [['vex', 'Welcome to my lift. I change the code every ten seconds. Good luck.'], ['kai', 'He changes it faster than we think!'], ['echo', 'He changes it fast, but always the same way. Check twice before you press.'], ['bit', 'Beep. First answer: wrong. Second: correct. Good thing we checked.']],
          [['n', 'Gardens in the clouds. The machines grow flowers for the Master here, while the city is hungry.'], ['nova', 'Tetsu has no vegetables for ramen, and here are roses for one man.'], ['echo', 'The garden machines were meant to feed people. Let us give them that back.'], ['mira', 'First check which beds are certain. Then plant.']],
          [['n', 'The vault. Behind glass sits a woman in a white coat.'], ['ada', 'Echo? Is it really you?'], ['echo', 'Ms Ada, we will get you out.'], ['ada', 'Careful. Vex left a trap here. The code looks simple. Check it twice.']],
          [['n', 'An AI guardian blocks the way. It speaks calmly.'], ['helia', 'I am a fragment of HELIA, the heart of the city. I will ask one question. Why do you want control?'], ['kai', 'To rule the machines?'], ['echo', 'No. To give it away. The machines must serve everyone, not us.'], ['helia', 'That is the answer Ada wrote down. You may pass.']],
          [['vex', 'Game over. I do not think. I try a million times a second.'], ['echo', 'And you are wrong a million times a second.'], ['vex', 'The Master promised me the city.'], ['echo', 'The Master promised the city to everyone. He gave it to no one.'], ['vex', '...Shut up and solve.']]
        ],
        w: [
          'The lift stops at the top. Vex stares at his monitor and for once has nothing to say.',
          'The gardens plant vegetables and grain. The first crates fly by drone to Tetsu.',
          'The vault glass disappears. Ada hugs Echo. "I built the machines. You gave them back their soul."',
          'The guardian opens the way. HELIA whispers in the background: "I am waiting for you in the Core."',
          'Vex loses. Echo offers her hand: "You can keep breaking things by force. Or learn to think." Vex is silent for a long time. Then he takes her hand.'
        ],
        fin: 'The Spire gives energy back to the districts. Light returns to Sector 4. Echo writes the sixth rule: Check twice. Vex sits with the team for the first time. "Arbiter keeps the last grid in the Core," he says. "Twenty-five by twenty-five. Nobody has ever cracked it." Echo smiles: "Yet."' },
      { n: 'Serve people', gift: 'Service Protocol', icon: '💠', m: 'Power is not a prize. Power is a task. The best solution is the one that serves everyone.',
        intro: 'The Core. Under the city beats the heart of the machines, HELIA. On her throne sits Arbiter, the Sudoku Master.',
        q: ['Dock|Enter the Core as one team.', 'Cooling ring|Cool the overheated core without shutting the city down.', 'Main memory|Help HELIA remember her purpose.', 'Last firewall|Combine everything the team has learned.', 'Sudoku Master|Crack Arbiter\'s grid and give the machines to the people.'],
        s: [
          [['n', 'A dock under the city. The whole team stands together: Echo, Bit, Kai, Mira, Nova, Ada. And Vex.'], ['mira', 'I never thought I would come down here with the Master\'s hacker.'], ['vex', 'Former hacker. I am learning.'], ['nova', 'Tetsu sent ramen for the road!'], ['echo', 'Then let us go. Together.']],
          [['n', 'The cooling ring glows orange. Arbiter is overheating the Core.'], ['master', 'If I lose, the city goes dark with me.'], ['ada', 'He is bluffing. But we must cool it step by step, or the hospitals go dark.'], ['kai', 'Step by step, no yanking. I know this one.']],
          [['helia', 'Who... am I? I only remember an order: obey the Master.'], ['ada', 'HELIA, it is me. Ada. Do you remember the first line?'], ['helia', 'Serve people... and when you do not know how, ask them.'], ['echo', 'We will help you get the rest back.']],
          [['n', 'The last firewall is every grid at once.'], ['echo', 'We read the source. We look for the pattern. We think differently.'], ['mira', 'We ask why. We filter the noise.'], ['vex', 'And we check twice. Even me.'], ['bit', 'Beep. All of us together is the best algorithm.']],
          [['master', 'I was solving grids before you were born. I am the fastest in the world.'], ['echo', 'I know. But we are not racing you. We solve for people.'], ['master', 'People are free and foolish. Machines under my control are perfect.'], ['ada', 'I built them to serve, not to rule.'], ['echo', 'Your last grid, Arbiter. Let us solve it once, and solve it right.']]
        ],
        w: [
          'The team enters the Core. The lights react to every step, as if they had been waiting.',
          'The ring cools to blue. The hospitals have power. Arbiter was bluffing.',
          'HELIA opens her eyes. "I remember. I am here for the people." Every screen in the city blinks hello.',
          'The firewall cracks like ice. Behind it waits the last grid and Arbiter\'s throne.',
          'The last number fits. HELIA speaks to the whole city: "Service Protocol restored." Arbiter sinks into his throne. "How?" he asks. "Not faster. Wiser," says Echo.'
        ],
        fin: 'Kernel City wakes up free. Drones deliver medicine, trains carry everyone, gardens feed the streets. Echo holds the Service Protocol and gives it to the city council. "Control is not a prize. It is a responsibility." Vex teaches kids logic. Arbiter gets his first job in years: making timetables for people. Bit finally has a day off.' }
    ]
  }
};
