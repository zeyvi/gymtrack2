# GymTracker Focus — Biblioteka i kreator planów

Zachowano trzy zakładki: Trening, Kalendarz, Progres oraz dotychczasowy zapis danych `gymtracker-iphone14plus`.

## Nowości
- Katalog ze zdjęciami, wyszukiwarką, filtrem grup mięśniowych i szczegółami ćwiczenia.
- Źródło katalogu: [free-exercise-db](https://github.com/yuhonas/free-exercise-db), licencja Unlicense. Zawiera ponad 800 ćwiczeń. Dostęp do internetu jest niezbędny do pierwszego załadowania pełnego katalogu i zdjęć.
- Polski opis obejmuje mięśnie i wskazówkę ogólną, a szczegółowe instrukcje z bazy są wyświetlane w oryginalnym języku angielskim (bez automatycznego tłumaczenia).
- Tworzenie i usuwanie rodzajów treningów; edycja, dodawanie, usuwanie i zmiana kolejności ćwiczeń.
- Historyczne sesje i ich ciężary nie są usuwane wraz z planem.
- Możliwość przywrócenia gotowych planów.
- Uwaga: nie edytuj planu będącego w trakcie wykonywania; aplikacja blokuje tę operację.

## Publikowanie
Wrzuć zawartość folderu na GitHub Pages. Aby zachować dane z poprzedniej wersji, utrzymaj ten sam adres URL i domenę strony.


## Kopia danych
W zakładce **Trening**, w sekcji **Kopia danych**, wybierz **Pobierz kopię**.
Aby ją odtworzyć, wybierz **Wczytaj kopię**, wskaż pobrany plik JSON i potwierdź.
Przywrócenie zastępuje dane zapisane w przeglądarce.

## Testy w przeglądarce
Uruchom serwer z katalogu projektu. W drugim terminalu otwórz nową sesję
testową, która korzysta z odrębnego profilu Chromium.

```sh
python -m http.server 8765 --bind 127.0.0.1
```

```sh
npx --yes --package @playwright/cli playwright-cli -s=gymtrack-test open http://127.0.0.1:8765
npx --yes --package @playwright/cli playwright-cli -s=gymtrack-test run-code --filename tests/browser.js
npx --yes --package @playwright/cli playwright-cli -s=gymtrack-test close
```
