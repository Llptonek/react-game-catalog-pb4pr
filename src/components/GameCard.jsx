function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary">Szczegóły</button>
      </div>
    </div>
  );
}

export default GameCard;
