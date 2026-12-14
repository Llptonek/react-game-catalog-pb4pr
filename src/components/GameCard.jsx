function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <img src={game.image} alt={game.title} />
        <p>Gatunek: {game.genre}</p>
        <p>Cena: {game.price}</p>
        <p>Rok: {game.year}</p>
        <p>Opis: {game.description}</p>
        <button className="btn btn-primary">Szczegóły</button>
      </div>
    </div>
  );
}

export default GameCard;
