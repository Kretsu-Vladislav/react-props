import React from "react";

function Card({ title, description, image }) {
  const handleAlert = () => {
    alert(`Ви обрали: ${title}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col justify-between border border-slate-100">
      <div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
        <div className="p-5">
          <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      
      <div className="p-5 pt-0">
        <button 
          onClick={handleAlert}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 active:scale-95 text-sm"
        >
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;