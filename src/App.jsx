import React, { useEffect, useState } from "react";
import Card from "./components/Card";

export default function App() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]); // cartas viradas no momento
  const [matched, setMatched] = useState([]); // cartas já combinadas
  const [disabled, setDisabled] = useState(false); // previne clique rápido demais
  const [score, setScore] = useState(0);

  // Carrega 8 Pokémons aleatórios e cria pares
  useEffect(() => {
    async function load() {
      const ids = Array.from({ length: 8 }, () =>
        Math.floor(Math.random() * 150) + 1
      );
      const data = await Promise.all(
        ids.map((id) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json())
        )
      );
      const cardsData = data
        .flatMap((p) => [
          { id: p.id + "a", name: p.name, img: p.sprites.front_default },
          { id: p.id + "b", name: p.name, img: p.sprites.front_default },
        ])
        .sort(() => Math.random() - 0.5); // embaralha
      setCards(cardsData);
    }
    load();
  }, []);

  function handleClick(card, index) {
    if (disabled) return;
    if (flipped.length === 0) {
      setFlipped([index]);
    } else if (flipped.length === 1) {
      setFlipped([flipped[0], index]);
      setDisabled(true);

      if (cards[flipped[0]].name === card.name) {
        setMatched([...matched, cards[flipped[0]].id, card.id]);
        setScore((s) => s + 1);
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }

  function resetTurn() {
    setFlipped([]);
    setDisabled(false);
  }

  return (
    <div className="container">
      <h1>Memory Game</h1>
      <p>Score: {score}</p>
      <div className="grid">
        {cards.map((c, index) => {
          const isFlipped =
            flipped.includes(index) || matched.includes(c.id);
          return (
            <Card
              key={c.id}
              data={c}
              flipped={isFlipped}
              click={() => handleClick(c, index)}
            />
          );
        })}
      </div>
    </div>
  );
}
