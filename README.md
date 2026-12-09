# Game Catalog
lalaala
Projekt startowy do nauki Reacta oraz pracy zespołowej z Git i GitHub. Aplikacja jest celowo niedokończona, a zespół trzyosobowy ma ją rozbudować. siema

## Uruchomienie

Potrzebujesz zainstalowanego Node.js.

```bash
npm install
npm run dev
```

Aplikacja uruchomi się pod adresem podanym w terminalu (zwykle http://localhost:5173).

## Podział zadań

Każdy uczeń pracuje na własnym branchu i zmienia tylko swoje pliki.

**Uczeń 1 – branch `feature/components`** (pliki w `src/components/`)

- karta gry (`GameCard.jsx`),
- wyświetlenie wszystkich gier (`GameCatalog.jsx`),
- wyszukiwarka po tytule (`SearchBar.jsx`),
- użycie propsów, `map()`, `filter()` i `useState`.

**Uczeń 2 – branch `feature/styling`** (pliki `src/styles/style.css` i `src/App.jsx`)

- użycie klas Bootstrapa i własnych klas CSS,
- stylizacja kart gier i wyszukiwarki,
- responsywny układ strony.

**Uczeń 3 – branch `feature/game-data`** (plik `src/data/games.js` i katalog `public/images/`)

- co najmniej 10 gier w tablicy `games`,
- uzupełnienie informacji o grach,
- grafiki do gier,
- taka sama struktura każdego obiektu (`id`, `title`, `genre`, `price`, `year`, `description`, `image`).

## Wspólne ustalenia

Nazwy propsów: `games` (GameCatalog), `game` (GameCard), `searchText` i `onSearchChange` (SearchBar).

Nazwy klas CSS, których używają komponenty (uczeń 2 stylizuje je w `style.css`, uczeń 1 dodaje je w kodzie):

- `app-header`, `app-title`
- `search-bar`, `search-input`
- `game-catalog`, `game-list`
- `game-card`, `game-card-image`, `game-card-title`, `game-card-genre`, `game-card-price`, `game-card-description`

Jeśli trzeba zmienić `className` w pliku innego ucznia, ustalcie to najpierw w zespole.

## Praca z Git i GitHub

1. **Fork.** Lider zespołu wchodzi na stronę repozytorium nauczyciela i klika **Fork**. Powstaje repozytorium zespołu na koncie lidera.
2. **Zaproszenia.** Lider wchodzi w repozytorium zespołu: **Settings → Collaborators → Add people** i zaprasza pozostałych uczniów. Zaproszenie trzeba zaakceptować.
3. **Klonowanie.** Każdy uczeń klonuje repozytorium **zespołu** (nie nauczyciela):

   ```bash
   git clone https://github.com/LOGIN-LIDERA/react-game-catalog.git
   cd react-game-catalog
   npm install
   ```

4. **Własny branch:**

   ```bash
   git checkout -b feature/components
   ```

   Nazwy branchy: `feature/components`, `feature/styling`, `feature/game-data`.

5. **Commity.** Commituj małymi, sensownymi krokami, z krótkim opisem zmiany:

   ```bash
   git status
   git add .
   git commit -m "Opis zmiany"
   ```

   Każdy uczeń robi minimum trzy sensowne commity.

6. **Push:**

   ```bash
   git push -u origin feature/components
   ```

   Kolejne pushe: samo `git push`.

7. **Pull request.** Na GitHubie kliknij **Compare & pull request**. Sprawdź, że:
   - base repository to repozytorium **zespołu** (nie nauczyciela),
   - base to `main`, a compare to Twój branch.

8. **Sprawdzanie kodu.** Każdy pull request sprawdza inny członek zespołu (nie autor). W zakładce **Files changed** czyta zmiany, dodaje komentarze i na końcu zatwierdza (**Approve**). Autor poprawia uwagi kolejnymi commitami na tym samym branchu.
9. **Scalanie.** Po zatwierdzeniu autor klika **Merge pull request**. Jeśli pojawi się konflikt, rozwiążcie go razem. Kolejne branche można zaktualizować:

   ```bash
   git checkout main
   git pull
   git checkout feature/styling
   git merge main
   ```

10. **Końcowa wersja.** Gdy wszystkie trzy pull requesty są scalone, pobierz projekt:

    ```bash
    git checkout main
    git pull
    npm install
    npm run dev
    ```

Na koniec zajęć każdy zespół prezentuje swoją aplikację i porównuje ją z efektami innych zespołów.
