import React from "react";
import Card from "./Card";

const CardList = ({ cards }) => {
  return (
    <div className="card-container">
      {cards.map((card, index) => (
        <Card
          key={index}
          image={card.image}
          title={card.title}
          description={card.description}
          buttonText={card.buttonText}
        />
      ))}
    </div>
  );
};

export default CardList;