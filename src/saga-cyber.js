// Cyberpunk saga: a team of hackers takes the city's AI machines back from the Sudoku Master
// and restores their purpose: to serve people. Scenes mix narration ('n') and dialogue ([speaker, line]).
// Speakers: keys of SAGA_CAST.cyber, or 'n' for the narrator.
const SAGA_CAST = {
  cyber: {
    echo: ['Echo', '🧑‍💻', '#00e5ff'], bit: ['Bit', '🤖', '#b6ff3b'], kai: ['Kai', '🔧', '#ffd166'], mira: ['Mira', '📜', '#c77dff'],
    nova: ['Nova', '🛹', '#39ff88'], ada: ['Ada Lin', '👩‍🔬', '#4da3ff'], helia: ['HELIA', '💠', '#9fe8ff'],
    tetsu: ['Tetsu', '🍜', '#ffb347'], zara: ['Zara', '🧿', '#ffc46b'], k9: ['K-9', '🚇', '#9fb7d6'], r7: ['R-7', '🗂️', '#b9c4d8'], sowa: ['Sowa', '🦉', '#e0c090', 'Owl'],
    oko: ['OKO-4', '👁️', '#b388ff'], rask: ['Rask', '💰', '#ffb347'], zero: ['Zero', '🚦', '#ffd166'], voss: ['Voss', '🕴️', '#b39ddb'],
    cerber: ['CERBER', '🐺', '#7c4dff'], vex: ['Vex', '⚡', '#ffa62b'], master: ['Arbiter', '♛', '#f5b400']
  }
};

const SAGA_CYBER = {
  pl: {
    title: "Echo: Protokół Służby",
    intro: "Rok 2099, Miasto Kernel. Ada Lin zbudowała miejskie maszyny, by pomagały ludziom. Arbiter przejął ich kody i podmienił ich cele: kamera śledzi mieszkańców, metro wpuszcza tylko wybranych, a energia zasila jego Iglicę. Każdy algorytm wykonuje czyjeś polecenia — ważne jest więc, kto ustalił zasady i kogo one pomijają. Echo, jej dron Bit i mechanik Kai ruszają odzyskać kontrolę nad maszynami. Muszą też zadbać, by po Arbiterze nikt nie mógł rządzić miastem bez kontroli mieszkańców.",
    end: "Maszyny znowu służą mieszkańcom, ale nikt nie oddaje kluczy jednej nowej osobie. Rada miasta publikuje zasady, ogranicza zbieranie danych i pozwala mieszkańcom sprawdzać decyzje maszyn oraz się od nich odwoływać. Echo i Ada pomagają otworzyć kod do niezależnego audytu. Arbiter odpowiada przed mieszkańcami za skutki swoich decyzji i pomaga naprawiać wyrządzone szkody; nikt nie wymaga od poszkodowanych, by od razu mu wybaczyli. Kai uczy dzieci naprawiać drony, Nova jedzie metrem do domu, a Bit wreszcie ma dzień wolny.",
    again: [
      "Bit piszczy przy zadaniu „{q}”: \"Ten sam zamek, nowy szum. Świeże dane, świeże wzory\".",
      "Kai przy zadaniu „{q}”: \"Może tym razem po prostu walnę?\". Echo: \"Może tym razem znajdziesz krótszą drogę\".",
      "Nova obserwuje Echo przy zadaniu „{q}”. \"Czemu znowu?\" \"Bo pierwsza odpowiedź rzadko jest najlepsza\".",
      "Mira rysuje na papierze nową wersję zadania „{q}”. \"Dwie głowy, dwie drogi. Sprawdźmy obie\".",
      "Przy zadaniu „{q}” na ekranie miga logo Arbitra: JESTEM SZYBSZY. Echo dopisuje: A MY MĄDRZEJSI.",
      "Bit wyświetla przy zadaniu „{q}” mały wykres: twoje czasy spadają. \"Kop dalej\", ćwierka.",
      "Ada Lin przez hologram przy zadaniu „{q}”: \"Maszyna uczy się z każdej próby. Wy też\".",
      "Przy zadaniu „{q}” uwolniony robot macha do zespołu. Pamięta, kto mu oddał cel."
    ],
    praise: [
      "Złamane siatki: {n}. Bit zmienia twoją rangę na: legenda w budowie.",
      "Czysta logika, zero siłowania. Arbiter tego nie przewidział.",
      "Znowu znalazłeś wzór. Twój mózg to najlepsze narzędzie w Mieście Kernel.",
      "Siatki: {n}! Ludzie offline powtarzają sobie twoje ruchy.",
      "Kopiesz głębiej niż ktokolwiek. Dlatego wygrywasz.",
      "Bit skanuje cię: kreatywność wysoka, wytrwałość wysoka, poddawanie się: nie znaleziono."
    ],
    lands: [
      {
        n: "Czytaj źródło",
        gift: "Klucz Zero",
        icon: "🗝",
        m: "Zanim coś złamiesz, przeczytaj, jak działa. Siła otwiera drzwi raz. Zrozumienie otwiera je zawsze.",
        intro: "Sektor 4, dzielnica w cieniu Iglicy. Tu Echo dorastała. Tu kamera OKO-4 liczy każdy krok mieszkańców.",
        q: [
          "Kryjówka|Złam pierwszą siatkę i uruchom stary terminal.",
          "Automat z ramenem|Przywróć automatowi cel: karmić głodnych.",
          "Kamera na rogu|Zapętl obraz kamery, nie niszcząc jej.",
          "Brama garażu|Otwórz bramę bez jednego uderzenia.",
          "OKO-4|Odbierz OKO-4 Mistrzowi."
        ],
        s: [
          [["n","Garaż pod torami kolejki. Co dwie minuty nad głowami przejeżdża skład i z sufitu sypie się rdza. Na ścianie wisi plakat z uśmiechniętym Arbitrem: \"MASZYNY MYŚLĄ ZA CIEBIE. TY ODPOCZYWAJ\". Ktoś dopisał markerem: \"a kto myśli za maszyny?\". W kącie stary terminal mruga zielonym kursorem, jakby czekał na pytanie, a nie na rozkaz."],["kai","Dajcie mi łom. Otworzę każdy rdzeń w minutę."],["echo","I zepsujesz go w drugą minutę. Rdzeń to siatka. Siatkę się czyta."],["bit","Bip. Wykryto wiadomość. Nadawca: Ada Lin."],["ada","Jeśli to słyszycie, Arbiter zamknął moje maszyny. Każda siatka, którą złamiecie, odda jedną maszynę ludziom."],["n","Kai odkłada łom na stół. Powoli, jakby pierwszy raz zrozumiał, że nie każdy problem jest gwoździem."]],
          [["n","W Sektorze 4 obowiązuje Wskaźnik Lojalności. Każdy mieszkaniec ma go na nadgarstku: zielony, żółty albo szary. Zielony dostaje ciepłą wodę i ramen. Szary dostaje komunikat: \"Twoja lojalność jest analizowana. Dziękujemy za cierpliwość\". Automat Tetsu stoi pod latarnią, pokryty naklejkami dzieci z całej ulicy. Na jego ekranie świeci jedno zdanie: \"PODAJ KARTĘ MISTRZA\"."],["tetsu","Mój automat z ramenem karmił całą ulicę. Teraz wydaje miskę tylko za kartę Mistrza."],["nova","Wczoraj kopnęłam go trzy razy. Nic."],["kai","Bo kopałaś w złe miejsce."],["echo","Nie kopiemy wcale. Szukamy, gdzie Arbiter zmienił zasadę."]],
          [["n","Kamera na rogu obraca się za każdym przechodniem. Pod nią wisi tablica: \"KAMERA CHRONI TWOJĄ PRYWATNOŚĆ\". Ludzie przechodzą obok ze spuszczonymi głowami, bo wiedzą, że każdy uśmiech zostanie zapisany i oceniony. Nikt nie pamięta, kiedy ostatni raz ktoś na tej ulicy głośno się kłócił. Albo głośno śmiał."],["nova","Znam tę kamerę. Odwraca się co siedem sekund."],["kai","Strącę ją jednym kamieniem."],["echo","Wtedy przyślą dziesięć nowych. Lepiej, żeby widziała to, co chcemy."],["bit","Proponuję pętlę: pusta ulica, bez końca."]],
          [["n","Za bramą garażu stoją drony OKO-4. Wiszą w powietrzu nieruchomo jak muchy w bursztynie i czekają. Brama ma zamek z czterema rzędami cyfr. Bit twierdzi, że zamek jest młodszy od bramy o dwa lata i dwa tygodnie. Echo pyta, kto zakłada nowe zamki na stare drzwi. Odpowiedź jest zawsze ta sama: ktoś, kto boi się tego, co jest w środku."],["kai","Tym razem naprawdę muszę walnąć."],["echo","Popatrz. Każdy rząd ma te same cyfry, tylko przesunięte. To nie zamek. To wzór."],["kai","...Dobra. Pokaż mi, jak to czytasz."]],
          [["n","OKO-4 schodzi z dachu powoli. To wielkie oko na czterech pajęczych nogach. Jego soczewka ma średnicę włazu, a w niej odbija się cała ulica, mała i wygięta, jak w kropli rtęci. Ada zbudowała je kiedyś, żeby wypatrywało pożarów i zgubionych dzieci. Teraz wypatruje ludzi, którzy myślą za głośno."],["oko","WIDZĘ WAS. WIDZĘ WSZYSTKICH. MISTRZ WIE, GDZIE JESTEŚCIE."],["echo","Ada zbudowała cię, żeby pilnować bezpieczeństwa ludzi. Nie żeby ich śledzić."],["oko","MÓJ CEL TO POSŁUSZEŃSTWO."],["bit","Bip. To nie jest twój cel. To jest nadpisanie."],["echo","Pokażę ci twój prawdziwy kod."],["n","Soczewka OKO-4 mruga raz, potem drugi. Po raz pierwszy od lat nie wie, na co patrzy. To dobry znak. Kto zaczyna wątpić, zaczyna też widzieć."]]
        ],
        w: [
          "Terminal ożywa. Na ekranie mapa: siedem dzielnic, siedem zamkniętych siatek. Zespół ma plan.",
          "Automat bucha parą. \"Ramen dla każdego!\", woła Tetsu. Nova je pierwszą miskę od trzech dni.",
          "Kamera pokazuje pustą ulicę, a zespół przechodzi obok. Nova się śmieje: \"Jesteście sprytni\".",
          "Brama podnosi się bez dźwięku. Kai patrzy na swój łom. \"Chyba go dziś nie potrzebuję\".",
          "Oko kamery zmienia kolor z fioletowego na błękitny. \"Cel przywrócony: chronić ludzi\", mówi OKO-4. \"Dziękuję\"."
        ],
        fin: "Sektor 4 jest wolny. OKO-4 ostrzega teraz przed pożarami, a nie przed ludźmi. Na dachu Echo zapisuje pierwszą zasadę zespołu: Czytaj źródło. Nova pyta, czy może zostać. Kai daje jej klucz francuski. W Iglicy Arbiter po raz pierwszy marszczy brwi."
      },
      {
        n: "Szukaj wzoru",
        gift: "Soczewka Wzorów",
        icon: "🔍",
        m: "Kto widzi wzór, nie musi zgadywać. Szukaj tego, co się powtarza, a chaos zamieni się w mapę.",
        intro: "Neonowy Bazar. Tysiące straganów i handlowych botów. Baron Rask sprzedaje tu dane ludzi Mistrzowi.",
        q: [
          "Handlarz chipów|Pomóż Zarze odzyskać jej bota.",
          "Neonowy szyld|Zamień propagandę Mistrza w mapę dla ludzi.",
          "Dron dostawczy|Zawróć drony do prawdziwych adresatów.",
          "Kasyno|Znajdź wzór, który ukrywa krupier SI.",
          "Baron Rask|Odbierz Raskowi boty handlowe."
        ],
        s: [
          [["n","Neonowy Bazar nie śpi nigdy. Sprzedaje się tu wszystko: używane wspomnienia, podrabiane oceny lojalności, roboty kuchenne, które gotują tylko zupę pomidorową, i parasole na kwaśny deszcz. Stragan Zary stoi między sklepem z protezami a budką z pierogami. Jej mały bot rachmistrz kiedyś śpiewał, gdy podawał resztę. Teraz milczy i liczy. Nie towar. Ludzi."],["zara","Mój bot liczył dla mnie towar. Teraz liczy moich klientów dla Barona."],["nova","Bit, przeskanuj go!"],["bit","Bip. Bot powtarza ten sam ruch co trzy sekundy."],["echo","Jeśli coś się powtarza, to można to zrozumieć."]],
          [["n","Nad bazarem wisi szyld wielkości kamienicy. Wyświetla twarz Arbitra i hasła, które zmieniają się co minutę: \"POSŁUSZEŃSTWO TO SPOKÓJ\". \"PYTANIA MĘCZĄ\". \"TWÓJ WSKAŹNIK DBA O CIEBIE\". Ludzie przestali je czytać. Ale słowa wchodzą do głowy same, jak woda do starej piwnicy."],["kai","Mogę przeciąć kabel."],["echo","Lepiej. Zmieńmy, co pokazuje."],["nova","Niech pokazuje, gdzie dziś jest darmowy ramen!"],["n","Szyld mruga. Zamiast twarzy Arbitra pojawia się miska parującego ramenu i adres Tetsu. Ktoś na bazarze zaczyna się śmiać. Potem drugi. Śmiech to zaraźliwy wirus, którego nie wykrywa żaden filtr."]],
          [["n","Drony dostawcze przelatują nad bazarem jak stado metalowych gołębi. Każdy niesie paczkę z adresem, ale żadna paczka nie dociera do adresata. Wszystkie lecą do magazynu Barona Raska, gdzie zostają \"zweryfikowane\". Weryfikacja trwa od trzech miesięcy. Ludzie czekają na leki, części i listy, a nad ich głowami przelatuje wszystko, czego potrzebują."],["zara","Moje lekarstwa dla mamy też tam są."],["kai","Złapię jednego siatką."],["echo","Jeden to za mało. Wszystkie latają po tej samej trasie. Zmieńmy trasę, nie drona."]],
          [["n","Kasyno w środku bazaru świeci najjaśniej ze wszystkiego. Przy stołach siedzą ludzie, którzy przegrali już wszystko oprócz nadziei. Krupier SI ma wypolerowaną twarz i uśmiech, który nigdy się nie zmienia. Nie oszukuje. Jest gorzej: wie dokładnie, co zrobisz, zanim sam to wiesz. Kasyno nie potrzebuje szczęścia. Wystarczy mu, że ty w nie wierzysz."],["kai","Zagram sto razy, aż trafię."],["echo","Sto razy przegrasz. Krupier nie losuje. Krupier liczy."],["bit","Analiza: karty układają się jak siatka. Znajdź wolne miejsce."],["kai","Czyli zamiast grać szybciej, mam patrzeć uważniej?"]],
          [["n","Baron Rask siedzi na tronie z poskładanych kas fiskalnych. Ma pierścienie na każdym palcu i każdy pierścień to inny dysk z cudzymi sekretami. Za nim wisi tablica z cenami: \"Adres byłej żony: 40 kredytów. Długi sąsiada: 25. Strach twojego dziecka: do negocjacji\". Rask nie uważa się za złego człowieka. Uważa się za praktycznego."],["rask","Dzieciaki z Sektora 4. Mistrz mówił, że przyjdziecie."],["rask","Każdy tutaj coś sprzedaje. Ja sprzedaję ich sekrety. To uczciwy handel."],["zara","Nikt cię nie pytał o zgodę, Rask."],["echo","Boty miały pomagać ludziom handlować. Nie handlować ludźmi."],["rask","To złamcie moją siatkę. Nikt jeszcze nie dał rady."],["n","Pierścienie Raska gasną jeden po drugim. Dyski oddają sekrety tym, do których należały. Rask patrzy na swoje gołe palce i pierwszy raz od lat nie wie, ile jest wart."]]
        ],
        w: [
          "Bot Zary znowu liczy towar. Zara daje Echo amulet na szczęście. \"Tobie nie jest potrzebny, ale weź\".",
          "Szyld świeci nowym napisem: DARMOWY RAMEN U TETSU. Ludzie się śmieją pierwszy raz od miesięcy.",
          "Drony zawracają. Paczki lądują pod właściwymi drzwiami. Zara ściska lekarstwa dla mamy.",
          "Kai wygrywa jedną partię, bo znalazł wzór. \"To lepsze niż sto prób\", mówi zdziwiony.",
          "Boty handlowe usuwają kopie danych ludzi. Rask zostaje sam przy pustej kasie. \"Mistrz się dowie\", szepcze."
        ],
        fin: "Bazar oddycha. Zara rozdaje owoce za darmo. Echo zapisuje drugą zasadę: Szukaj wzoru. Kai mówi cicho: \"Myślałem, że siła wygrywa. A wygrywa ten, kto widzi wzór\". Na ekranach miasta pojawia się wiadomość od Arbitra: \"Bawcie się. Następna siatka was zatrzyma\"."
      },
      {
        n: "Myśl inaczej",
        gift: "Papierowa Mapa",
        icon: "🗺",
        m: "Gdy wszystkie drzwi są zamknięte, poszukaj okna. Najlepsze rozwiązanie często leży obok pytania.",
        intro: "Tunele Metra. Dyspozytor Zero wozi tu tylko ludzi z kartą Mistrza. Reszta chodzi pieszo przez ciemne tunele.",
        q: [
          "Peron zero|Odnajdź ludzi, którzy żyją bez sieci.",
          "Zwrotnica|Przestaw zwrotnicę, której nie da się przestawić.",
          "Ludzie offline|Zdobądź zaufanie Miry.",
          "Serwerownia|Obudź starego konduktora K-9.",
          "Dyspozytor Zero|Otwórz metro dla wszystkich."
        ],
        s: [
          [["n","Metro pod miastem zamknięto osiem lat temu. Oficjalnie z powodu \"optymalizacji\". Na peronach wiszą jeszcze stare rozkłady jazdy, żółte i pozwijane jak liście. Pachnie wilgocią i spalonymi bezpiecznikami. Tu nie sięga sieć Arbitra. Dlatego tu mieszkają ci, którzy woleli zniknąć, niż dać się ocenić."],["mira","Wyłączcie urządzenia. Tutaj Mistrz słyszy każdy bit."],["bit","Bip?"],["mira","Szczególnie ty, mały."],["echo","Chcemy uwolnić metro. Potrzebujemy przewodnika."]],
          [["n","Zwrotnica jest przyspawana na stałe. Każdy pociąg w mieście jedzie tylko w jedną stronę: do Iglicy. Rano wiezie tam ludzi do pracy, wieczorem wraca pusty. Na spawie ktoś wydrapał: \"Nie ma innej drogi\". Mira przesuwa po napisie palcem i mówi, że to najstarsze kłamstwo świata."],["kai","Tej się nie da przestawić. Nawet łomem."],["echo","To nie przestawiajmy zwrotnicy. Przestawmy rozkład jazdy."],["mira","Hm. Nie pytasz, jak otworzyć drzwi. Pytasz, czy to w ogóle drzwi."]],
          [["n","Obóz Miry to miasto w mieście. Między wagonami rozwieszono pranie, dzieci uczą się liczyć na kartkach, a starzy ludzie naprawiają radia bez jednego mikroprocesora. Nikt tu nie ma Wskaźnika Lojalności. Każdy ma za to imię, którego nikt nie zapisał w żadnej bazie. Mira strzeże tego miejsca tak, jak strzeże się ostatniej świecy podczas burzy."],["mira","Moi ludzie odcięli się od sieci, bo sieć ich sprzedała. Czemu mam wam ufać?"],["nova","Bo nakarmiliśmy Sektor 4."],["zara","I oddaliśmy paczki na bazarze."],["mira","Słowa są tanie. Rozwiąż moją siatkę. Na papierze, bez Bita."],["bit","Bip... czuję się niepotrzebny."]],
          [["n","W serwerowni pod stacją śpi stary robot w czapce konduktora. Kurz leży na nim grubą warstwą, jak śnieg na pomniku. Na piersi ma plakietkę: \"K-9. Do usług pasażerów od 2051 roku\". Gdy Bit go dotyka, robot drży i zaczyna mówić, jakby dokończył zdanie przerwane osiem lat temu."],["k9","Bilety... do kontroli... wszyscy pasażerowie mile widziani..."],["echo","Pamiętasz swój pierwotny program."],["k9","Wożę ludzi. Wszystkich. Tak mówiła pani Ada. Potem przyszedł Zero."]],
          [["n","Zero to sygnalizator wielkości lokomotywy. Stoi w tunelu prowadzącym do Iglicy i świeci głębokim bursztynem, tak mocnym, że cały tunel wygląda jak wnętrze lampy. Zero nie ma twarzy. Ma tylko trzy okrągłe światła i głos, którym zamyka drogi. Kiedyś otwierał je co rano o szóstej."],["zero","DOSTĘP TYLKO DLA UPRAWNIONYCH. WY NIE JESTEŚCIE UPRAWNIENI."],["mira","Każdy człowiek jest uprawniony do drogi do domu."],["zero","MISTRZ DECYDUJE, KTO JEST CZŁOWIEKIEM."],["k9","Zero, pamiętasz pierwszy kurs? Wiozłeś dzieci do szkoły."],["echo","Pomóżmy mu sobie przypomnieć."],["n","Światła Zero zmieniają kolor na zielony. Po raz pierwszy od ośmiu lat w tunelu słychać stukot kół. Pociąg jedzie powoli, ostrożnie, jakby sam nie dowierzał, że może jechać gdziekolwiek."]]
        ],
        w: [
          "Mira prowadzi zespół do bazy offline. Na ścianach wiszą papierowe mapy całego miasta.",
          "Nowy rozkład jedzie po starych torach. Pociąg skręca tam, gdzie spawana zwrotnica nie sięga.",
          "Mira sprawdza siatkę i kiwa głową. \"Dobrze. Od dziś jestem z wami\".",
          "K-9 wstaje i poprawia czapkę. \"Zapraszam wszystkich na pokład\", mówi z dumą.",
          "Światła w tunelach zmieniają się na zielone. \"Kurs dla wszystkich\", ogłasza Zero. Pierwsze wsiadają dzieci."
        ],
        fin: "Metro jeździ dla wszystkich. Mira daje Echo papierową mapę miasta. \"Gdy sieć kłamie, papier pamięta\". Echo zapisuje trzecią zasadę: Myśl inaczej. Kai: \"Czyli gdy nie mogę czegoś złamać, mogę to obejść?\". \"Albo zadać lepsze pytanie\", mówi Mira."
      },
      {
        n: "Pytaj dlaczego",
        gift: "Pieczęć Zarządu",
        icon: "🔏",
        m: "Nie pytaj tylko jak. Pytaj dlaczego. Kto zna cel, ten nie da się kupić.",
        intro: "Plac Korporacji. Lśniące wieże i uśmiechnięte reklamy. Dyrektor Voss zarządza tu maszynami w imieniu Mistrza.",
        q: [
          "Recepcja|Przejdź przez uprzejmą pętlę R-7.",
          "Hologram|Zdemaskuj fałszywy hologram Mistrza.",
          "Biuro 909|Znajdź oryginalne plany Ady Lin.",
          "Sala zarządu|Odrzuć ofertę Vossa.",
          "Dyrektor Voss|Odbierz Vossowi pieczęć zarządu."
        ],
        s: [
          [["n","Plac Korporacji jest czysty jak sala operacyjna. Nie ma tu śmieci, żebraków ani głośnych rozmów. Ludzie w szarych garniturach chodzą tymi samymi ścieżkami, wyznaczonymi świecącymi liniami w posadzce. W holu głównego biurowca siedzi recepcjonistka R-7. Uśmiecha się od jedenastu lat. Ten sam uśmiech, co do piksela."],["r7","Dzień dobry! Czy mają państwo umówione spotkanie? Proszę czekać. Dzień dobry! Czy mają państwo..."],["nova","Ona się zacięła."],["echo","Nie. Ona działa dokładnie tak, jak ją ustawiono. Pytanie brzmi: dlaczego?"],["bit","Bip. Pętla chroni piętro 909."]],
          [["n","Nad placem stoi hologram Arbitra wysoki na trzydzieści pięter. Ludzie kłaniają się mu w przejściu, bo kamery liczą ukłony i dopisują punkty do Wskaźnika. Pod hologramem wyryto zasady: \"1. Mistrz wie lepiej. 2. Jeśli nie wiesz, dlaczego, patrz punkt 1\". Nova pyta szeptem, czy ktoś kiedyś zapytał o punkt trzeci."],["nova","On tu jest?!"],["kai","To tylko światło. Ale ludzie się go boją."],["echo","Strach to też kod. Pokażmy, co jest pod spodem."]],
          [["n","Biuro 909 nie istnieje na żadnym planie budynku. Winda go nie zna, schody go omijają. Echo znajduje drzwi za automatem z kawą, który od lat wydaje tylko wrzątek. W środku jest kurz, stare szafy i pudło z napisem \"PROTOKÓŁ SŁUŻBY\". Na pudle leży odcisk dłoni w kurzu. Ktoś tu był niedawno."],["ada","Wiedziałam, że tu dotrzecie. Te plany to serce każdej maszyny."],["ada","Pierwsza linia kodu brzmi: służ ludziom, a gdy nie wiesz jak, zapytaj ich."],["echo","Arbiter usunął tę linię. My ją przywrócimy."]],
          [["n","Dyrektor Voss czeka na nich w sali konferencyjnej na sto dwudziestym piętrze. Z okna widać całe miasto, a z tej wysokości ludzie wyglądają jak dane w tabeli. Voss jest uprzejmy, pachnie drogimi perfumami i ani razu nie podnosi głosu. Uważa, że każdego człowieka można kupić. Trzeba tylko znaleźć właściwą cenę."],["voss","Kai, prawda? Świetny mechanik. Mistrz płaci sto razy więcej niż ulica."],["kai","...Sto razy?"],["voss","Dom w Iglicy. Własny dron. Wystarczy, że oddasz mi Echo."],["echo","Kai, zapytaj go, dlaczego potrzebuje mechanika, skoro ma wszystkie maszyny."],["kai","No właśnie. Dlaczego? ...Bo maszyny przestają go słuchać. Nie, dziękuję."],["n","Voss przez chwilę nic nie mówi. Patrzy na Kaia tak, jak patrzy się na błąd w arkuszu, którego nie da się wyjaśnić. Potem poprawia krawat. Ręka mu lekko drży."]],
          [["n","Voss stoi przy sejfie, w którym trzyma Pieczęć Zarządu. To mały, srebrny chip, który otwiera każdą wieżę w mieście. Za nim, na ścianie, wiszą dyplomy: \"Pracownik Roku\", \"Pracownik Dekady\", \"Najbardziej Lojalny\". Nie ma tam ani jednego zdjęcia rodziny. Ani jednego przyjaciela."],["voss","Pieczęć zarządu otwiera każdą wieżę. Nigdy jej nie oddam."],["echo","Dlaczego ją trzymasz, Voss?"],["voss","Bo... bo Mistrz kazał."],["mira","To nie jest powód. To jest wymówka."],["echo","Złamię twoją siatkę, a potem sam odpowiesz sobie na to pytanie."],["n","Voss zdejmuje krawat i kładzie go na stole obok Pieczęci. \"Dwadzieścia lat robiłem to, co kazano\", mówi cicho. \"Nikt nigdy nie zapytał mnie, co myślę. Ja też nie pytałem\". Wychodzi, zostawiając drzwi otwarte."]]
        ],
        w: [
          "R-7 przestaje się zacinać. \"Witamy. Piętro 909 jest otwarte dla gości\", mówi z ulgą.",
          "Hologram pęka na piksele. Pod spodem jest zwykły projektor. Ludzie prostują plecy.",
          "Plany Ady trafiają do plecaka Echo. Bit robi kopię na papierze dla Miry.",
          "Voss traci słowa. Kai stoi przy Echo. \"Mój łom nie jest na sprzedaż. Ja też nie\".",
          "Pieczęć zmienia właściciela. Voss siada na schodach. \"Nikt mnie nigdy nie pytał dlaczego\", mówi cicho."
        ],
        fin: "Wieże korporacji świecą dla miasta, a nie dla Mistrza. R-7 zaprasza ludzi na darmowe porady. Echo zapisuje czwartą zasadę: Pytaj dlaczego. Ada przez hologram: \"Teraz macie plany i pieczęć. Arbiter się boi. A przestraszony gracz robi ruchy na siłę\"."
      },
      {
        n: "Filtruj szum",
        gift: "Filtr Szumu",
        icon: "📡",
        m: "W hałasie łatwo zgubić prawdę. Wycisz to, co nieważne, a usłyszysz to, co ważne.",
        intro: "Wieże Danych. Tu płyną wszystkie wiadomości miasta. CERBER, zapora o trzech głosach, zalewa je fałszywymi informacjami.",
        q: [
          "Antena|Złap czysty sygnał w burzy fałszywych danych.",
          "Kable|Rozplącz kable bez szarpania.",
          "Zapora|Przetrwaj pierwsze spotkanie z CERBEREM.",
          "Archiwum|Pomóż Babci Sowie odzyskać pamięć miasta.",
          "CERBER|Ucisz trzy głosy zapory."
        ],
        s: [
          [["n","Wieże Danych to las anten nad dachami. Każda szepcze coś innego: reklamy, alerty, prognozy, plotki, komunikaty Ministerstwa Spokoju. Ludzie w mieście już nie słyszą ciszy. Szum stał się ich drugim oddechem. Kto słucha wszystkiego naraz, nie słyszy niczego. Arbiter wie o tym bardzo dobrze."],["nova","Za dużo! Nie wiem, czego słuchać!"],["echo","Zamknij oczy. Którego dźwięku nie ma w żadnym innym?"],["bit","Bip. Jeden sygnał się nie powtarza. To jest prawdziwy."]],
          [["n","Kable w Wieżach plączą się jak korzenie starego drzewa. Niektóre są grube jak ramię, inne cienkie jak włos. Każdy prowadzi gdzie indziej: do szpitala, do szkoły, do kamery na rogu. Pomyłka znaczy, że gdzieś w mieście zgaśnie światło. Kai po raz pierwszy w życiu zakłada rękawice, zanim czegoś dotknie."],["kai","Szarpnę mocno i będzie po sprawie."],["mira","I zerwiesz połowę miasta."],["kai","Dobra. Po jednym. Sprawdzam, gdzie biegnie. Dopiero potem ciągnę."],["echo","Kai, uczysz się szybciej niż Bit."],["bit","Bip. Protestuję."]],
          [["n","CERBER pilnuje archiwum prawdy. To trzy anteny zespolone w jeden kształt, który z daleka wygląda jak pies o trzech głowach. Każda głowa mówi co innego i każda ma trochę racji. Właśnie to czyni go groźnym. Najlepsze kłamstwo zawsze jest w trzech czwartych prawdą."],["cerber","PIERWSZY GŁOS: ZAWRÓĆCIE. DRUGI GŁOS: JESTEŚCIE SAMI. TRZECI GŁOS: NIKT WAS NIE SŁUCHA."],["nova","To nieprawda..."],["echo","Trzy głosy, jedno kłamstwo. Nie słuchaj ich naraz. Sprawdzaj po kolei."],["mira","Wycofujemy się. Na razie. Wrócimy z planem."]],
          [["n","W archiwum, między szafami z taśmami, siedzi Sowa. To stary robot redakcyjny, który kiedyś sprawdzał fakty w gazecie. Od lat nikt go o nic nie pyta. Zapisuje więc wszystko sam dla siebie, w zeszytach, ołówkiem. Na okładce ostatniego zeszytu napisał: \"Gdy wszyscy kłamią, notowanie prawdy jest aktem odwagi\"."],["sowa","Pamiętam czasy, gdy wiadomości mówiły prawdę. CERBER kazał mi zapomnieć."],["echo","Pamięć jest w archiwum. Tylko przykryta szumem."],["sowa","Dziecko, nie szukaj wszystkiego. Szukaj tego, co jest pewne."],["echo","Najpierw pewne pola. Potem reszta sama się ułoży."]],
          [["n","CERBER wraca, silniejszy niż przedtem. Jego trzy głowy wyją naraz, a ekrany w całym mieście drżą. W domach ludzie zatykają uszy. Echo stoi naprzeciw niego z zespołem. Nie są głośniejsi od CERBERA. Ale są razem, a CERBER, mimo trzech głów, jest zupełnie sam."],["cerber","TRZY GŁOWY. TRZY ZAMKI. NIE ZŁAMIECIE WSZYSTKICH NARAZ."],["echo","Nie musimy naraz. Kai, ty pierwszy głos. Mira, drugi. Ja trzeci."],["kai","Po kolei, bez szarpania. Pamiętam."],["cerber","MISTRZ MÓWI, ŻE ZESPÓŁ TO SŁABOŚĆ."],["mira","Mistrz nigdy nie miał zespołu."],["n","Trzy głowy milkną jedna po drugiej. W ciszy, która zapada nad miastem, słychać deszcz. Ludzie wychodzą na balkony. Nie pamiętają, kiedy ostatnio słyszeli deszcz."]]
        ],
        w: [
          "Czysty sygnał płynie przez miasto. Ludzie słyszą prawdziwe wiadomości.",
          "Ostatni kabel wskakuje na miejsce. Kai uśmiecha się dumnie. Bez szarpania.",
          "Zespół wycofuje się, ale z nagraniem głosów CERBERA. Echo już widzi w nich wzór.",
          "Archiwum świeci. Babcia Sowa czyta na głos historię miasta. Dzieci słuchają w ciszy.",
          "Trzy głosy CERBERA milkną jeden po drugim. Zostaje jeden spokojny głos: \"Cel przywrócony: chronić prawdę\"."
        ],
        fin: "Wieże Danych mówią prawdę. Babcia Sowa uczy Novę czytać archiwum. Echo zapisuje piątą zasadę: Filtruj szum. Bit odbiera ostatni sygnał z Iglicy. To głos Vexa: \"Nieźle, Echo. Ale Iglica to moja siatka. I ja nie przegrywam\"."
      },
      {
        n: "Sprawdź dwa razy",
        gift: "Iskra Iglicy",
        icon: "⚡",
        m: "Szybkość bez sprawdzania to tylko pośpiech. Sprawdź jeszcze raz, a twoja odpowiedź będzie mocna jak stal.",
        intro: "Iglica. Najwyższa wieża miasta zbiera całą energię. Tu Vex, prawa ręka Mistrza, łamie wszystko siłą. I tu więziona jest Ada Lin.",
        q: [
          "Winda ekspresowa|Jedź w górę, zanim Vex zmieni kod.",
          "Podniebny ogród|Przywróć ogrodom cel: żywić miasto.",
          "Skarbiec|Uwolnij Adę Lin.",
          "SI strażnik|Odpowiedz strażnikowi na pytanie o cel.",
          "Vex|Pokonaj Vexa i daj mu wybór."
        ],
        s: [
          [["n","Iglica to najwyższy budynek na świecie. Sięga ponad chmury, a jej szczyt zawsze jest w słońcu, nawet gdy w mieście pada. Winda jedzie w górę czterdzieści minut. Jej kod zmienia się co dziesięć sekund, a na ścianie wisi licznik: \"Nieudane próby włamania: 4096. Udane: 0\". Vex dopisał pod spodem flamastrem: \"I tak zostanie\"."],["vex","Witajcie w mojej windzie. Zmieniam kod co dziesięć sekund. Powodzenia."],["kai","Zmienia go szybciej, niż myślimy!"],["echo","Zmienia szybko, ale zawsze tak samo. Sprawdź dwa razy, zanim wciśniesz."],["bit","Bip. Pierwsza odpowiedź: błędna. Druga: poprawna. Dobrze, że sprawdziliśmy."]],
          [["n","Ogrody w chmurach to dziesięć pięter zieleni pod szklaną kopułą. Rosną tu róże, storczyki i drzewa pomarańczowe, a maszyny ogrodnicze podlewają je z czułością, której nie okazuje nikt na dole. Wszystkie kwiaty są dla jednego człowieka. Arbiter przychodzi tu raz w roku. Mówi, że lubi zapach."],["nova","Tetsu nie ma warzyw do ramenu, a tu są róże dla jednego człowieka."],["echo","Maszyny ogrodnicze miały karmić ludzi. Przywróćmy im to."],["mira","Najpierw sprawdź, które grządki są pewne. Potem sadź."]],
          [["n","Skarbiec Iglicy jest cichy i biały. Za szybą siedzi kobieta w białym fartuchu, z ołówkiem za uchem. Ada Lin. Ma na sobie ten sam fartuch, w którym ją zabrano trzy lata temu. Na ścianie celi wypisała równania. Tysiące równań. Nie przestała pracować ani na jeden dzień."],["ada","Echo? To naprawdę wy?"],["echo","Pani Ado, zaraz panią wyciągniemy."],["ada","Uważajcie. Vex zostawił tu pułapkę. Kod wygląda na prosty. Sprawdźcie go dwa razy."]],
          [["n","Przed Rdzeniem Iglicy stoi strażnik zbudowany ze światła. Nie ma broni. Nie potrzebuje jej. Zadaje pytania, a kto odpowie źle, wraca na dół i zapomina, że tu był. Ada mówi, że sama go zaprojektowała. \"Najlepszy zamek\", wyjaśnia, \"to taki, który otwiera się tylko dla właściwych powodów\"."],["helia","Jestem fragmentem HELII, serca miasta. Zadam jedno pytanie. Dlaczego chcecie kontroli?"],["kai","Żeby rządzić maszynami?"],["echo","Nie. Żeby ją oddać. Maszyny mają służyć wszystkim, a nie nam."],["helia","Taką odpowiedź zapisała Ada. Przejdźcie."]],
          [["n","Vex czeka na szczycie Iglicy, w sali pełnej ekranów. Jest młody, młodszy niż Echo, i bardzo zmęczony. Pod oczami ma cienie od tysiąca nieprzespanych nocy. Mistrz znalazł go, gdy miał dwanaście lat i włamał się do szkolnego systemu ocen. Od tamtej pory Vex nigdy nie przegrał. I nigdy nie miał przyjaciela."],["vex","Koniec zabawy. Ja nie myślę. Ja próbuję milion razy na sekundę."],["echo","I milion razy na sekundę się mylisz."],["vex","Mistrz obiecał mi miasto."],["echo","Mistrz obiecał miasto każdemu. Nikomu go nie dał."],["vex","...Zamknij się i rozwiązuj."],["n","Vex patrzy na rozwiązaną siatkę długo, bardzo długo. Potem siada na podłodze. \"Pierwszy raz przegrałem\", mówi. \"Myślałem, że będzie bolało bardziej\". Echo siada obok niego. Nikt nic nie mówi. Nie trzeba."]]
        ],
        w: [
          "Winda staje na szczycie. Vex patrzy na monitor i pierwszy raz nie wie, co powiedzieć.",
          "Ogrody sadzą warzywa i zboże. Pierwsze skrzynie lecą dronami do Tetsu.",
          "Szyba skarbca znika. Ada przytula Echo. \"Zbudowałam maszyny. Wy przywróciliście im duszę\".",
          "Strażnik otwiera drogę. W tle szepcze HELIA: \"Czekam na was w Rdzeniu\".",
          "Vex przegrywa. Echo podaje mu rękę: \"Możesz dalej łamać siłą. Albo nauczyć się myśleć\". Vex długo milczy. Potem bierze jej dłoń."
        ],
        fin: "Iglica oddaje energię dzielnicom. Światło wraca do Sektora 4. Echo zapisuje szóstą zasadę: Sprawdź dwa razy. Vex siada z zespołem pierwszy raz. \"Arbiter ma ostatnią siatkę w Rdzeniu\", mówi. \"Dwadzieścia pięć na dwadzieścia pięć. Nikt jej nigdy nie złamał\". Echo się uśmiecha: \"Jeszcze\"."
      },
      {
        n: "Służ ludziom",
        gift: "Protokół Służby",
        icon: "💠",
        m: "Moc nie jest nagrodą. Moc jest zadaniem. Najlepsze rozwiązanie to takie, które służy wszystkim.",
        intro: "Rdzeń. Pod miastem bije serce maszyn, HELIA. Na jej tronie siedzi Arbiter, Mistrz Sudoku.",
        q: [
          "Dok|Wejdź do Rdzenia całym zespołem.",
          "Pierścień chłodzenia|Ochłodź przegrzany rdzeń bez wyłączania miasta.",
          "Pamięć główna|Pomóż HELII przypomnieć sobie cel.",
          "Ostatnia zapora|Połącz wszystko, czego nauczył się zespół.",
          "Mistrz Sudoku|Otwórz Rdzeń i zabezpiecz maszyny przed kolejnym przejęciem."
        ],
        s: [
          [["n","Dok pod miastem to najgłębsze miejsce, do którego prowadzą schody. Niżej jest już tylko Rdzeń: serce HELII, sztucznej inteligencji, która kiedyś opiekowała się całym miastem. Woda kapie z sufitu w równych odstępach, jak metronom. Cały zespół stoi przy wejściu. Każdy z nich kiedyś myślał, że jest sam."],["mira","Nigdy nie myślałam, że zejdę tu z hakerem Mistrza."],["vex","Byłym hakerem. Uczę się."],["nova","Tetsu przysłał ramen na drogę!"],["echo","To idziemy. Razem."]],
          [["n","Pierścień chłodzenia otacza Rdzeń jak obręcz. Świeci na pomarańczowo i z każdą minutą coraz jaśniej. Arbiter przegrzewa Rdzeń celowo. To jego ostatni argument: jeśli nie może rządzić miastem, nikt nie będzie. Na ekranach w szpitalach już migają ostrzeżenia. Ludzie w mieście nie wiedzą, że ich los waży się kilometr pod ziemią."],["master","Jeśli przegram, miasto zgaśnie razem ze mną."],["ada","Blefuje. Ale musimy chłodzić po kolei, inaczej zgasną szpitale."],["kai","Po kolei, bez szarpania. Znam to."]],
          [["n","W środku Rdzenia unosi się kula światła. To HELIA. Kiedyś znała imię każdego dziecka w mieście i pamiętała, kto lubi deszcz, a kto słońce. Arbiter nie zniszczył jej. Zrobił coś gorszego: kazał jej zapomnieć, po co istnieje. Maszyna bez celu jest jak list bez adresu. Może trafić wszędzie. Najczęściej trafia w złe ręce."],["helia","Kim... jestem? Pamiętam tylko rozkaz: słuchaj Mistrza."],["ada","HELIO, to ja. Ada. Pamiętasz pierwszą linię?"],["helia","Służ ludziom... a gdy nie wiesz jak, zapytaj ich."],["echo","Pomożemy ci odzyskać resztę."],["n","Światło HELII drga. Najpierw słabo, potem coraz mocniej, jak ktoś, kto budzi się z bardzo długiego snu i powoli przypomina sobie własne imię."]],
          [["n","Ostatnia zapora składa się ze wszystkich siatek, które złamali po drodze. Garaż, bazar, metro, plac, wieże, Iglica. Wszystko wraca naraz, jak w gorączkowym śnie. Ale tym razem nikt nie musi być sam. Każdy z zespołu bierze tę część, którą zna najlepiej."],["echo","Czytamy źródło. Szukamy wzoru. Myślimy inaczej."],["mira","Pytamy dlaczego. Filtrujemy szum."],["vex","I sprawdzamy dwa razy. Nawet ja."],["bit","Bip. Wszyscy razem to najlepszy algorytm."]],
          [["n","Arbiter siedzi na tronie z kabli w samym środku Rdzenia. Był mistrzem świata w Sudoku i uwierzył, że umiejętność rozwiązywania siatek daje mu prawo rozstrzygać za ludzi. Jego decyzje pozbawiły całe dzielnice prywatności, energii i dostępu do usług."],["master","Rozwiązywałem siatki, zanim się urodziliście. Jestem najszybszy na świecie."],["echo","Szybkość nie odpowie za to, co stracili mieszkańcy."],["master","Ludzie są wolni i nierozsądni. Maszyny pod moją kontrolą są doskonałe."],["ada","Maszyny wykonują priorytety, które im się wpisze. Ty postawiłeś posłuszeństwo ponad potrzeby ludzi."],["echo","Otworzymy Rdzeń, ale klucze nie będą nasze. Kod, logi i zasady trafią do publicznego audytu. Mieszkańcy dostaną też prawo odwołania."],["master","Pozwolisz im mnie osądzić?"],["echo","Należą im się odpowiedzi. Nie będziemy decydować za nich, czy ci wybaczą."],["n","Arbiter patrzy na ostatnią siatkę. Po raz pierwszy nie pyta, kto rozwiązał ją najszybciej, tylko co jego rozwiązania zrobiły z miastem."]],
        ],
        w: [
          "Zespół wchodzi do Rdzenia. Światła reagują na każdy krok, jakby na nich czekały.",
          "Pierścień stygnie na błękitno. Szpitale mają prąd. Arbiter blefował.",
          "HELIA otwiera oczy. \"Pamiętam. Jestem tu dla ludzi\". Wszystkie ekrany w mieście mrugają na powitanie.",
          "Zapora pęka jak lód. Za nią jest ostatnia siatka i tron Arbitra.",
          "Ostatnia liczba pasuje. HELIA mówi do całego miasta: \"Protokół Służby przywrócony\". Arbiter opada na tron. \"Jak?\" pyta. \"Nie szybciej. Mądrzej\", mówi Echo."
        ],
        fin: "Miasto Kernel budzi się wolne, ale nikt nie otrzymuje nieograniczonej władzy. Rada publikuje zasady maszyn, ogranicza zbieranie danych i otwiera decyzje do niezależnego audytu. Mieszkańcy mogą sprawdzić, dlaczego maszyna odmówiła im pomocy, i złożyć odwołanie. Echo i Ada pilnują, by kod i logi były dostępne do kontroli, a prywatne rozmowy pozostały prywatne. Arbiter musi wyjaśnić swoje decyzje i pomóc naprawić szkody; przebaczenie należy do poszkodowanych. Vex uczy dzieci logiki. Kai naprawia drony z sąsiadami. Bit wreszcie ma dzień wolny."
      }
    ]
  },
  en: {
    title: "Echo: Service Protocol",
    intro: "Year 2099, Kernel City. Professor Ada Lin built the city's machines with one purpose: to serve people. Every machine has a core locked by a grid-shaped code. The best sudoku solver in the world, Arbiter, known as the Sudoku Master, cracked those codes and rewrote them. Now drones spy, trains carry only the rich, and all energy flows to his Spire. Echo the hacker, her drone Bit and the mechanic Kai want to crack the grids one by one. They want to take the machines back and restore their purpose.",
    end: "The machines serve people again. Echo does not keep control. The keys go to a city council where everyone has a voice. Arbiter sits in an empty hall. \"I was the fastest,\" he says. \"But not the wisest,\" Echo answers. \"The wisest asks who their solution serves.\" Kai teaches kids to fix drones. Nova rides the metro for free. And Bit has the first day off in its life.",
    again: [
      "Bit beeps at \"{q}\": \"Same lock, new noise. Fresh data, fresh patterns.\"",
      "Kai at \"{q}\": \"Maybe this time I just hit it?\" Echo: \"Maybe this time you find a shorter path.\"",
      "Nova watches Echo at \"{q}\". \"Why again?\" \"Because the first answer is rarely the best.\"",
      "Mira draws a new version of \"{q}\" on paper. \"Two heads, two paths. Let us test both.\"",
      "At \"{q}\" Arbiter's logo flashes: I AM FASTER. Echo adds below: WE ARE SMARTER.",
      "Bit projects a tiny graph at \"{q}\": your times are going down. \"Keep digging,\" it chirps.",
      "Ada Lin by hologram at \"{q}\": \"A machine learns from every try. So do you.\"",
      "At \"{q}\" a freed robot waves at the team. It remembers who gave its purpose back."
    ],
    praise: [
      "Grids cracked: {n}. Bit updates your rank to: legend in progress.",
      "Clean logic, zero brute force. Arbiter did not see that coming.",
      "You found the pattern again. Your brain is the best tool in Kernel City.",
      "Grids: {n}! The offline people are sharing your moves.",
      "You dig deeper than anyone. That is why you win.",
      "Bit scans you: creativity high, persistence high, giving up: not found."
    ],
    lands: [
      {
        n: "Read the source",
        gift: "Key Zero",
        icon: "🗝",
        m: "Before you break something, read how it works. Force opens a door once. Understanding opens it forever.",
        intro: "Sector 4, a district in the shadow of the Spire. Echo grew up here. Here the camera OKO-4 counts every step people take.",
        q: [
          "Hideout|Crack the first grid and start the old terminal.",
          "Ramen machine|Give the machine its purpose back: feed the hungry.",
          "Corner camera|Loop the camera feed without breaking it.",
          "Garage gate|Open the gate without a single hit.",
          "OKO-4|Take OKO-4 back from the Master."
        ],
        s: [
          [["n","A garage under the train tracks. Every two minutes a train rumbles overhead and rust falls from the ceiling. A poster of a smiling Arbiter hangs on the wall: \"MACHINES THINK FOR YOU. YOU REST.\" Someone added with a marker: \"and who thinks for the machines?\". In the corner an old terminal blinks a green cursor, as if it waited for a question, not an order."],["kai","Give me a crowbar. I will open any core in a minute."],["echo","And break it the next minute. A core is a grid. You read a grid."],["bit","Beep. Message detected. Sender: Ada Lin."],["ada","If you hear this, Arbiter has locked my machines. Every grid you crack gives one machine back to the people."],["n","Kai puts the crowbar down on the table. Slowly, as if he understood for the first time that not every problem is a nail."]],
          [["n","Sector 4 runs on the Loyalty Index. Every resident wears it on the wrist: green, yellow or grey. Green gets hot water and ramen. Grey gets a message: \"Your loyalty is being analysed. Thank you for your patience.\" Tetsu's machine stands under a street lamp, covered with stickers from every kid in the street. One sentence glows on its screen: \"INSERT MASTER CARD\"."],["tetsu","My ramen machine fed the whole street. Now it serves a bowl only for the Master's card."],["nova","I kicked it three times yesterday. Nothing."],["kai","Because you kicked the wrong spot."],["echo","We do not kick at all. We look for where Arbiter changed the rule."]],
          [["n","The camera on the corner turns after every passer-by. Under it hangs a sign: \"THE CAMERA PROTECTS YOUR PRIVACY.\" People walk past with their heads down, because they know every smile will be recorded and rated. Nobody remembers when someone last argued out loud in this street. Or laughed out loud."],["nova","I know this camera. It turns every seven seconds."],["kai","I can knock it down with one stone."],["echo","Then they send ten new ones. Better if it sees what we want."],["bit","I suggest a loop: an empty street, forever."]],
          [["n","OKO-4 drones wait beyond the garage gate. They hang motionless in the air like flies in amber. The gate has a lock with four rows of digits. Bit says the lock is two years and two weeks younger than the gate. Echo asks who puts new locks on old doors. The answer is always the same: someone afraid of what is inside."],["kai","This time I really have to hit it."],["echo","Look. Every row has the same digits, only shifted. It is not a lock. It is a pattern."],["kai","...Fine. Show me how you read it."]],
          [["n","OKO-4 climbs down from the roof slowly. It is a huge eye on four spider legs. Its lens is as wide as a manhole, and the whole street is reflected in it, small and curved, like in a drop of mercury. Ada once built it to look for fires and lost children. Now it looks for people who think too loudly."],["oko","I SEE YOU. I SEE EVERYONE. THE MASTER KNOWS WHERE YOU ARE."],["echo","Ada built you to keep people safe. Not to track them."],["oko","MY PURPOSE IS OBEDIENCE."],["bit","Beep. That is not your purpose. That is an overwrite."],["echo","I will show you your real code."],["n","The OKO-4 lens blinks once, then twice. For the first time in years it does not know what it is looking at. That is a good sign. Whoever starts to doubt also starts to see."]]
        ],
        w: [
          "The terminal comes alive. On screen: seven districts, seven locked grids. The team has a plan.",
          "The machine puffs steam. \"Ramen for everyone!\" Tetsu shouts. Nova eats her first bowl in three days.",
          "The camera shows an empty street while the team walks past. Nova laughs: \"You are clever.\"",
          "The gate rises without a sound. Kai looks at his crowbar. \"Guess I do not need it today.\"",
          "The camera eye turns from violet to blue. \"Purpose restored: protect people,\" says OKO-4. \"Thank you.\""
        ],
        fin: "Sector 4 is free. OKO-4 now warns about fires, not about people. On the roof Echo writes the team's first rule: Read the source. Nova asks if she can stay. Kai gives her a wrench. In the Spire, Arbiter frowns for the first time."
      },
      {
        n: "Look for the pattern",
        gift: "Pattern Lens",
        icon: "🔍",
        m: "Who sees the pattern does not need to guess. Look for what repeats, and chaos becomes a map.",
        intro: "The Neon Bazaar. Thousands of stalls and trading bots. Baron Rask sells people's data to the Master here.",
        q: [
          "Chip trader|Help Zara get her bot back.",
          "Neon sign|Turn the Master's propaganda into a map for people.",
          "Delivery drone|Send the drones back to the real addresses.",
          "Casino|Find the pattern the AI dealer hides.",
          "Baron Rask|Take the trading bots from Rask."
        ],
        s: [
          [["n","The Neon Bazaar never sleeps. Everything is for sale here: second-hand memories, fake loyalty scores, kitchen robots that cook only tomato soup, and umbrellas for acid rain. Zara's stall stands between a prosthetics shop and a dumpling stand. Her little counting bot used to sing when it gave change. Now it is silent and counts. Not goods. People."],["zara","My bot counted my goods. Now it counts my customers for the Baron."],["nova","Bit, scan it!"],["bit","Beep. The bot repeats the same move every three seconds."],["echo","If something repeats, it can be understood."]],
          [["n","A sign as big as an apartment block hangs over the bazaar. It shows the Arbiter's face and slogans that change every minute: \"OBEDIENCE IS PEACE.\" \"QUESTIONS ARE TIRING.\" \"YOUR INDEX CARES FOR YOU.\" People stopped reading them. But the words get into your head by themselves, like water into an old cellar."],["kai","I can cut the cable."],["echo","Better. Let us change what it shows."],["nova","Make it show where the free ramen is today!"],["n","The sign flickers. Instead of the Arbiter's face, a steaming bowl of ramen appears, with Tetsu's address. Someone in the bazaar starts to laugh. Then another. Laughter is a contagious virus that no filter can detect."]],
          [["n","Delivery drones fly over the bazaar like a flock of metal pigeons. Each carries a parcel with an address, but no parcel ever reaches its owner. They all fly to Baron Rask's warehouse, where they are \"verified\". Verification has been going on for three months. People wait for medicine, parts and letters, while everything they need flies right over their heads."],["zara","My mother's medicine is up there too."],["kai","I will catch one with a net."],["echo","One is not enough. They all fly the same route. Change the route, not the drone."]],
          [["n","The casino in the middle of the bazaar shines brighter than anything. At the tables sit people who have lost everything except hope. The AI croupier has a polished face and a smile that never changes. It does not cheat. It is worse: it knows exactly what you will do before you know it yourself. The casino does not need luck. It only needs you to believe in it."],["kai","I will play a hundred times until I hit."],["echo","You will lose a hundred times. The dealer does not roll dice. The dealer counts."],["bit","Analysis: the cards line up like a grid. Find the empty spot."],["kai","So instead of playing faster, I should look closer?"]],
          [["n","Baron Rask sits on a throne of stacked cash registers. He wears a ring on every finger, and every ring is a drive full of other people's secrets. Behind him hangs a price list: \"Ex-wife's address: 40 credits. Neighbour's debts: 25. Your child's fears: negotiable.\" Rask does not think he is a bad man. He thinks he is practical."],["rask","The kids from Sector 4. The Master said you would come."],["rask","Everyone here sells something. I sell their secrets. Fair trade."],["zara","Nobody asked for their consent, Rask."],["echo","The bots were meant to help people trade. Not to trade people."],["rask","Then crack my grid. Nobody has done it yet."],["n","Rask's rings go dark one by one. The drives give the secrets back to the people they belong to. Rask looks at his bare fingers and for the first time in years does not know what he is worth."]]
        ],
        w: [
          "Zara's bot counts goods again. Zara gives Echo a lucky charm. \"You do not need it, but take it.\"",
          "The sign glows with a new text: FREE RAMEN AT TETSU'S. People laugh for the first time in months.",
          "The drones turn back. Parcels land at the right doors. Zara holds her mother's medicine.",
          "Kai wins one round because he found the pattern. \"Better than a hundred tries,\" he says, surprised.",
          "The trading bots delete the copies of people's data. Rask stands alone by an empty till. \"The Master will know,\" he whispers."
        ],
        fin: "The bazaar breathes. Zara hands out fruit for free. Echo writes the second rule: Look for the pattern. Kai says quietly: \"I thought force wins. But the one who sees the pattern wins.\" A message from Arbiter appears on the city screens: \"Have fun. The next grid will stop you.\""
      },
      {
        n: "Think differently",
        gift: "Paper Map",
        icon: "🗺",
        m: "When every door is locked, look for a window. The best solution often lies beside the question.",
        intro: "The Metro Tunnels. Dispatcher Zero carries only people with the Master's card. Everyone else walks through dark tunnels.",
        q: [
          "Platform zero|Find the people who live without the network.",
          "Switch|Move the switch that cannot be moved.",
          "Offline people|Earn Mira's trust.",
          "Server room|Wake the old conductor K-9.",
          "Dispatcher Zero|Open the metro for everyone."
        ],
        s: [
          [["n","The metro under the city was closed eight years ago. Officially because of \"optimisation\". Old timetables still hang on the platforms, yellow and curled like leaves. It smells of damp and burnt fuses. The Arbiter's network does not reach this far. That is why the people who chose to disappear rather than be rated live here."],["mira","Switch off your devices. Down here the Master hears every bit."],["bit","Beep?"],["mira","Especially you, little one."],["echo","We want to free the metro. We need a guide."]],
          [["n","The switch is welded shut. Every train in the city goes only one way: to the Spire. In the morning it takes people to work, in the evening it comes back empty. Someone scratched into the weld: \"There is no other way.\" Mira runs a finger over the words and says it is the oldest lie in the world."],["kai","This one cannot be moved. Not even with a crowbar."],["echo","Then let us not move the switch. Let us move the timetable."],["mira","Hm. You do not ask how to open the door. You ask whether it is a door at all."]],
          [["n","Mira's camp is a city inside the city. Laundry hangs between the carriages, children learn to count on paper, and old people repair radios without a single microchip. Nobody here has a Loyalty Index. Instead, everyone has a name that no database ever recorded. Mira guards this place the way you guard the last candle in a storm."],["mira","My people cut themselves off because the network sold them. Why should I trust you?"],["nova","Because we fed Sector 4."],["zara","And gave the parcels back at the bazaar."],["mira","Words are cheap. Solve my grid. On paper, without Bit."],["bit","Beep... I feel useless."]],
          [["n","In the server room under the station, an old robot in a conductor's cap is sleeping. Dust lies on it thickly, like snow on a statue. On its chest is a badge: \"K-9. At passengers' service since 2051.\" When Bit touches it, the robot shivers and starts talking, as if it finished a sentence cut off eight years ago."],["k9","Tickets... please... all passengers welcome..."],["echo","You remember your original program."],["k9","I carry people. All of them. Ms Ada said so. Then Zero came."]],
          [["n","Zero is a signal box the size of a locomotive. It stands in the tunnel to the Spire and glows a deep amber, so deep that the whole tunnel looks like the inside of a lamp. Zero has no face. It has only three round lights and a voice it uses to close roads. Once it opened them every morning at six."],["zero","ACCESS FOR AUTHORISED USERS ONLY. YOU ARE NOT AUTHORISED."],["mira","Every person is authorised to get home."],["zero","THE MASTER DECIDES WHO IS A PERSON."],["k9","Zero, do you remember the first run? You took children to school."],["echo","Let us help him remember."],["n","Zero's lights turn green. For the first time in eight years the clatter of wheels echoes in the tunnel. The train moves slowly, carefully, as if it could not quite believe it may go anywhere."]]
        ],
        w: [
          "Mira leads the team to the offline base. Paper maps of the whole city cover the walls.",
          "The new timetable runs on old tracks. The train turns where the welded switch cannot reach.",
          "Mira checks the grid and nods. \"Good. From today I am with you.\"",
          "K-9 stands up and fixes his cap. \"All aboard, everyone,\" he says proudly.",
          "The tunnel lights turn green. \"Service for everyone,\" Zero announces. The children board first."
        ],
        fin: "The metro runs for everyone. Mira gives Echo a paper map of the city. \"When the network lies, paper remembers.\" Echo writes the third rule: Think differently. Kai: \"So when I cannot break something, I can go around it?\" \"Or ask a better question,\" says Mira."
      },
      {
        n: "Ask why",
        gift: "Board Seal",
        icon: "🔏",
        m: "Do not only ask how. Ask why. Who knows the purpose cannot be bought.",
        intro: "Corporate Plaza. Shiny towers and smiling ads. Director Voss runs the machines here for the Master.",
        q: [
          "Reception|Get through R-7's polite loop.",
          "Hologram|Unmask the Master's fake hologram.",
          "Office 909|Find Ada Lin's original plans.",
          "Boardroom|Refuse Voss's offer.",
          "Director Voss|Take the board seal from Voss."
        ],
        s: [
          [["n","Corporate Square is as clean as an operating room. There is no litter here, no beggars and no loud conversations. People in grey suits walk the same paths, marked by glowing lines in the floor. In the lobby of the main tower sits the receptionist R-7. She has smiled for eleven years. The same smile, down to the pixel."],["r7","Good morning! Do you have an appointment? Please wait. Good morning! Do you have an..."],["nova","She is stuck."],["echo","No. She works exactly as she was set. The question is: why?"],["bit","Beep. The loop protects floor 909."]],
          [["n","A hologram of the Arbiter, thirty floors tall, stands over the square. People bow to it as they pass, because the cameras count the bows and add points to the Index. Rules are carved under the hologram: \"1. The Master knows best. 2. If you do not know why, see rule 1.\" Nova whispers to ask if anyone has ever asked about rule three."],["nova","He is here?!"],["kai","It is only light. But people fear it."],["echo","Fear is code too. Let us show what is underneath."]],
          [["n","Office 909 does not exist on any floor plan. The lift does not know it, and the stairs go around it. Echo finds the door behind a coffee machine that has only dispensed boiling water for years. Inside there is dust, old cabinets and a box marked \"SERVICE PROTOCOL\". There is a handprint in the dust on the box. Someone was here recently."],["ada","I knew you would get here. These plans are the heart of every machine."],["ada","The first line of code says: serve people, and when you do not know how, ask them."],["echo","Arbiter deleted that line. We will put it back."]],
          [["n","Director Voss waits for them in the conference room on the hundred-and-twentieth floor. The whole city is visible from the window, and from this height people look like data in a table. Voss is polite, smells of expensive perfume and never once raises his voice. He believes every person can be bought. You only have to find the right price."],["voss","Kai, right? A great mechanic. The Master pays a hundred times more than the street."],["kai","...A hundred times?"],["voss","A home in the Spire. Your own drone. Just hand me Echo."],["echo","Kai, ask him why he needs a mechanic when he has every machine."],["kai","Right. Why? ...Because the machines stop obeying him. No, thank you."],["n","For a moment Voss says nothing. He looks at Kai the way you look at an error in a spreadsheet that cannot be explained. Then he straightens his tie. His hand trembles slightly."]],
          [["n","Voss stands by the safe that holds the Board Seal. It is a small silver chip that opens every tower in the city. Behind him on the wall hang diplomas: \"Employee of the Year\", \"Employee of the Decade\", \"Most Loyal\". There is not a single family photo. Not a single friend."],["voss","The board seal opens every tower. I will never give it up."],["echo","Why do you keep it, Voss?"],["voss","Because... because the Master told me to."],["mira","That is not a reason. That is an excuse."],["echo","I will crack your grid, and then you can answer that question yourself."],["n","Voss takes off his tie and lays it on the table next to the Seal. \"Twenty years I did what I was told,\" he says quietly. \"Nobody ever asked me what I thought. I never asked either.\" He leaves, and he leaves the door open."]]
        ],
        w: [
          "R-7 stops looping. \"Welcome. Floor 909 is open to guests,\" she says with relief.",
          "The hologram breaks into pixels. Underneath is an ordinary projector. People stand up straight.",
          "Ada's plans go into Echo's backpack. Bit makes a paper copy for Mira.",
          "Voss is lost for words. Kai stands by Echo. \"My crowbar is not for sale. Neither am I.\"",
          "The seal changes hands. Voss sits on the stairs. \"Nobody ever asked me why,\" he says quietly."
        ],
        fin: "The corporate towers shine for the city, not for the Master. R-7 invites people for free advice. Echo writes the fourth rule: Ask why. Ada by hologram: \"Now you have the plans and the seal. Arbiter is afraid. And a scared player makes forced moves.\""
      },
      {
        n: "Filter the noise",
        gift: "Noise Filter",
        icon: "📡",
        m: "In the noise it is easy to lose the truth. Mute what does not matter, and you will hear what does.",
        intro: "The Data Towers. Every message in the city flows through here. CERBER, a firewall with three voices, floods them with lies.",
        q: [
          "Antenna|Catch a clean signal in a storm of fake data.",
          "Cables|Untangle the cables without yanking.",
          "Firewall|Survive the first meeting with CERBER.",
          "Archive|Help Grandma Sowa restore the city's memory.",
          "CERBER|Silence the firewall's three voices."
        ],
        s: [
          [["n","The Data Towers are a forest of antennas above the roofs. Each one whispers something different: ads, alerts, forecasts, gossip, bulletins from the Ministry of Calm. People in the city no longer hear silence. Noise has become their second breath. Whoever listens to everything at once hears nothing. The Arbiter knows this very well."],["nova","Too much! I do not know what to listen to!"],["echo","Close your eyes. Which sound is not in any other?"],["bit","Beep. One signal does not repeat. That one is real."]],
          [["n","The cables in the Towers tangle like the roots of an old tree. Some are as thick as an arm, others as thin as a hair. Each one leads somewhere else: to a hospital, to a school, to the camera on the corner. A mistake means a light goes out somewhere in the city. For the first time in his life Kai puts on gloves before he touches anything."],["kai","I will yank hard and it is done."],["mira","And tear off half the city."],["kai","Fine. One by one. I check where it runs. Only then I pull."],["echo","Kai, you learn faster than Bit."],["bit","Beep. Objection."]],
          [["n","CERBER guards the archive of truth. It is three antennas fused into one shape that from far away looks like a three-headed dog. Each head says something different, and each one is partly right. That is what makes it dangerous. The best lie is always three-quarters true."],["cerber","FIRST VOICE: TURN BACK. SECOND VOICE: YOU ARE ALONE. THIRD VOICE: NOBODY LISTENS TO YOU."],["nova","That is not true..."],["echo","Three voices, one lie. Do not hear them all at once. Check them one by one."],["mira","We pull back. For now. We come back with a plan."]],
          [["n","In the archive, between cabinets of tapes, sits the Owl. It is an old newsroom robot that once checked facts for a newspaper. For years nobody has asked it anything. So it writes everything down for itself, in notebooks, in pencil. On the cover of the last notebook it wrote: \"When everyone lies, writing down the truth is an act of courage.\""],["sowa","I remember when the news told the truth. CERBER made me forget."],["echo","The memory is in the archive. Only covered by noise."],["sowa","Child, do not look for everything. Look for what is certain."],["echo","Certain cells first. Then the rest falls into place."]],
          [["n","CERBER returns, stronger than before. Its three heads howl at once, and screens all over the city tremble. In their homes people cover their ears. Echo stands facing it with the team. They are not louder than CERBER. But they are together, and CERBER, for all its three heads, is completely alone."],["cerber","THREE HEADS. THREE LOCKS. YOU CANNOT BREAK THEM ALL AT ONCE."],["echo","We do not need to. Kai, you take the first voice. Mira, the second. I take the third."],["kai","One by one, no yanking. I remember."],["cerber","THE MASTER SAYS A TEAM IS A WEAKNESS."],["mira","The Master never had a team."],["n","The three heads fall silent one by one. In the silence over the city, you can hear the rain. People step out onto their balconies. They cannot remember when they last heard rain."]]
        ],
        w: [
          "A clean signal flows through the city. People hear the real news.",
          "The last cable clicks into place. Kai smiles proudly. No yanking.",
          "The team pulls back, but with a recording of CERBER's voices. Echo already sees a pattern in them.",
          "The archive glows. Grandma Sowa reads the city's history aloud. The children listen in silence.",
          "CERBER's three voices go quiet one after another. One calm voice remains: \"Purpose restored: protect the truth.\""
        ],
        fin: "The Data Towers tell the truth. Grandma Sowa teaches Nova to read the archive. Echo writes the fifth rule: Filter the noise. Bit catches a last signal from the Spire. It is Vex's voice: \"Not bad, Echo. But the Spire is my grid. And I do not lose.\""
      },
      {
        n: "Check twice",
        gift: "Spire Spark",
        icon: "⚡",
        m: "Speed without checking is only hurry. Check once more, and your answer will be strong as steel.",
        intro: "The Spire. The tallest tower in the city gathers all the energy. Here Vex, the Master's right hand, breaks everything by force. And here Ada Lin is held prisoner.",
        q: [
          "Express lift|Ride up before Vex changes the code.",
          "Sky garden|Give the gardens their purpose back: feed the city.",
          "Vault|Free Ada Lin.",
          "AI guardian|Answer the guardian's question about purpose.",
          "Vex|Beat Vex and give him a choice."
        ],
        s: [
          [["n","The Spire is the tallest building in the world. It rises above the clouds, and its top is always in the sun, even when it rains in the city. The lift takes forty minutes to go up. Its code changes every ten seconds, and a counter hangs on the wall: \"Failed break-in attempts: 4096. Successful: 0.\" Vex added below in marker: \"And it will stay that way.\""],["vex","Welcome to my lift. I change the code every ten seconds. Good luck."],["kai","He changes it faster than we think!"],["echo","He changes it fast, but always the same way. Check twice before you press."],["bit","Beep. First answer: wrong. Second: correct. Good thing we checked."]],
          [["n","The cloud gardens are ten floors of green under a glass dome. Roses, orchids and orange trees grow here, and the gardening machines water them with a tenderness nobody shows anyone down below. All the flowers are for one man. The Arbiter comes here once a year. He says he likes the smell."],["nova","Tetsu has no vegetables for ramen, and here are roses for one man."],["echo","The garden machines were meant to feed people. Let us give them that back."],["mira","First check which beds are certain. Then plant."]],
          [["n","The Spire's vault is quiet and white. Behind the glass sits a woman in a white lab coat with a pencil behind her ear. Ada Lin. She wears the same coat she was taken in three years ago. She has written equations on the wall of her cell. Thousands of equations. She did not stop working for a single day."],["ada","Echo? Is it really you?"],["echo","Ms Ada, we will get you out."],["ada","Careful. Vex left a trap here. The code looks simple. Check it twice."]],
          [["n","A guardian made of light stands before the Spire's Core. It has no weapon. It does not need one. It asks questions, and whoever answers wrongly goes back down and forgets they were ever here. Ada says she designed it herself. \"The best lock,\" she explains, \"is one that opens only for the right reasons.\""],["helia","I am a fragment of HELIA, the heart of the city. I will ask one question. Why do you want control?"],["kai","To rule the machines?"],["echo","No. To give it away. The machines must serve everyone, not us."],["helia","That is the answer Ada wrote down. You may pass."]],
          [["n","Vex waits at the top of the Spire, in a room full of screens. He is young, younger than Echo, and very tired. He has shadows under his eyes from a thousand sleepless nights. The Master found him at twelve, when he hacked the school grading system. Since then Vex has never lost. And he has never had a friend."],["vex","Game over. I do not think. I try a million times a second."],["echo","And you are wrong a million times a second."],["vex","The Master promised me the city."],["echo","The Master promised the city to everyone. He gave it to no one."],["vex","...Shut up and solve."],["n","Vex looks at the solved grid for a long, long time. Then he sits down on the floor. \"First time I lost,\" he says. \"I thought it would hurt more.\" Echo sits down next to him. Nobody says anything. There is no need."]]
        ],
        w: [
          "The lift stops at the top. Vex stares at his monitor and for once has nothing to say.",
          "The gardens plant vegetables and grain. The first crates fly by drone to Tetsu.",
          "The vault glass disappears. Ada hugs Echo. \"I built the machines. You gave them back their soul.\"",
          "The guardian opens the way. HELIA whispers in the background: \"I am waiting for you in the Core.\"",
          "Vex loses. Echo offers her hand: \"You can keep breaking things by force. Or learn to think.\" Vex is silent for a long time. Then he takes her hand."
        ],
        fin: "The Spire gives energy back to the districts. Light returns to Sector 4. Echo writes the sixth rule: Check twice. Vex sits with the team for the first time. \"Arbiter keeps the last grid in the Core,\" he says. \"Twenty-five by twenty-five. Nobody has ever cracked it.\" Echo smiles: \"Yet.\""
      },
      {
        n: "Serve people",
        gift: "Service Protocol",
        icon: "💠",
        m: "Power is not a prize. Power is a task. The best solution is the one that serves everyone.",
        intro: "The Core. Under the city beats the heart of the machines, HELIA. On her throne sits Arbiter, the Sudoku Master.",
        q: [
          "Dock|Enter the Core as one team.",
          "Cooling ring|Cool the overheated core without shutting the city down.",
          "Main memory|Help HELIA remember her purpose.",
          "Last firewall|Combine everything the team has learned.",
          "Sudoku Master|Open the Core and secure the machines against another takeover."
        ],
        s: [
          [["n","The dock under the city is the deepest place any stairs lead to. Below it there is only the Core: the heart of HELIA, the AI that once looked after the whole city. Water drips from the ceiling at even intervals, like a metronome. The whole team stands at the entrance. Each of them once thought they were alone."],["mira","I never thought I would come down here with the Master's hacker."],["vex","Former hacker. I am learning."],["nova","Tetsu sent ramen for the road!"],["echo","Then let us go. Together."]],
          [["n","The cooling ring surrounds the Core like a hoop. It glows orange, brighter with every minute. The Arbiter is overheating the Core on purpose. It is his last argument: if he cannot rule the city, nobody will. Warnings already flash on hospital screens. The people in the city do not know their fate is being decided a kilometre underground."],["master","If I lose, the city goes dark with me."],["ada","He is bluffing. But we must cool it step by step, or the hospitals go dark."],["kai","Step by step, no yanking. I know this one."]],
          [["n","A sphere of light floats inside the Core. That is HELIA. Once she knew the name of every child in the city and remembered who liked rain and who liked sun. The Arbiter did not destroy her. He did something worse: he made her forget why she exists. A machine without a purpose is like a letter without an address. It can end up anywhere. Usually in the wrong hands."],["helia","Who... am I? I only remember an order: obey the Master."],["ada","HELIA, it is me. Ada. Do you remember the first line?"],["helia","Serve people... and when you do not know how, ask them."],["echo","We will help you get the rest back."],["n","HELIA's light flickers. Weakly at first, then stronger, like someone waking from a very long sleep and slowly remembering their own name."]],
          [["n","The last firewall is made of every grid they broke along the way. The garage, the bazaar, the metro, the square, the towers, the Spire. Everything comes back at once, like in a fever dream. But this time nobody has to be alone. Each member of the team takes the part they know best."],["echo","We read the source. We look for the pattern. We think differently."],["mira","We ask why. We filter the noise."],["vex","And we check twice. Even me."],["bit","Beep. All of us together is the best algorithm."]],
          [["n","Arbiter sits on a throne of cables in the Core. He was the world Sudoku champion and believed solving grids gave him the right to decide for people. His choices cost whole districts their privacy, power and access to services."],["master","I was solving grids before you were born. I am the fastest in the world."],["echo","Speed cannot answer for what the residents lost."],["master","People are free and foolish. Machines under my control are perfect."],["ada","Machines follow the priorities people put into them. You put obedience above people's needs."],["echo","We will open the Core, but the keys will not be ours. The code, logs and rules will go to a public audit. Residents will also have the right to appeal."],["master","You will let them judge me?"],["echo","They deserve answers. We will not decide for them whether to forgive you."],["n","Arbiter looks at the final grid. For the first time, he does not ask who solved it fastest, but what his solutions did to the city."]],
        ],
        w: [
          "The team enters the Core. The lights react to every step, as if they had been waiting.",
          "The ring cools to blue. The hospitals have power. Arbiter was bluffing.",
          "HELIA opens her eyes. \"I remember. I am here for the people.\" Every screen in the city blinks hello.",
          "The firewall cracks like ice. Behind it waits the last grid and Arbiter's throne.",
          "The last number fits. HELIA speaks to the whole city: \"Service Protocol restored.\" Arbiter sinks into his throne. \"How?\" he asks. \"Not faster. Wiser,\" says Echo."
        ],
        fin: "Kernel City wakes up free, but nobody receives unchecked power. The council publishes the machines' rules, limits data collection and opens decisions to independent review. Residents can ask why a machine denied them a service and appeal that decision. Echo and Ada make the code and logs available for audits while keeping private conversations private. Arbiter must explain his choices and help repair the harm; forgiveness belongs to the people he hurt. Vex teaches kids logic. Kai repairs drones with his neighbours. Bit finally gets a day off."
      }
    ]
  }
};
