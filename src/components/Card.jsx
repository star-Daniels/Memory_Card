import React from "react";

export default function Card({ data, flipped, click }) {
  return (
    <div className={`card ${flipped ? "flipped" : ""}`} onClick={click}>
      {flipped ? (
        <img src={data.img} alt={data.name} />
      ) : (
        <div className="back"></div>
      )}
      <p>{flipped && data.name}</p>
    </div>
  );
}
