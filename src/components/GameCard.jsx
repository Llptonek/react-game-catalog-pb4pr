import {useState,useEffect} from "react"

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const[dihText,setDihText] = useState("")
  const[dihCena,setDihCena] = useState(0)

useEffect(() => {
    if (game.discount > 0) {
        setDihText("ZAJEBISTA PRZECENAAAAAAA!!!!!!!!!!!!!!!!!")
        setDihCena(Math.round(game.price * (100 - game.discount) / 100),2)
    } else {
        setDihText("")
        setDihCena(game.price)
    }
}, [game])

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <img src={game.image} alt={game.title} className="card-image game-card-image"/>
        <p className="card-genre game-card-genre">Gatunek: {game.genre}</p>
        <p className="card-price game-card-price">Cena: {dihCena}</p>
        <p className="card-year game-card-year">Rok: {game.year}</p>
        <p className="card-description game-card-description">Opis: {game.description}</p>
        <p className="card-dihText game-card-dihText">{dihText} {game.discount}%</p>
        <p>Ocena :{game.rating}</p>
        <button className="btn btn-primary">Szczegóły</button>
      </div>
    </div>
  );
}

export default GameCard;
