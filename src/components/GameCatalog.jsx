import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import {useState} from "react"

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)
  const [searchText,setSearchText] = useState();

  return (
    <div className="game-catalog">
      <SearchBar 
      searchText={searchText}
      onSearchChange={setSearchText}
      />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          {searchText.toLowerCase()}
          {games.filter(game =>game.title.toLowerCase().includes(searchText.toLowerCase())).map(game => (<GameCard key={game.id} game={game} />))}
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
