import React from "react";
import Card from "../Card/Card";

function CardList({ cards }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Tailwind CSS Grid замість старого файлу стилей */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card) => (
          <Card 
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;