import React from 'react'
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import cozimento from "../assets/mdi--clock-time-eight-outline 1.svg";
import calorias from "../assets/mdi--fire.svg";
import estrela from "../assets/mdi--star.svg";



const ReceitaDetalhe = () => {
    
    const { id } = useParams();
    const [receita, setReceita] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [checkedItems, setCheckedItems] = useState([]);


    useEffect(() => {
    if (receita?.ingredients) {
    setCheckedItems(new Array(receita.ingredients.length).fill(false));
      }
    }, [receita]);


    useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setReceita(data);
        setCarregando(false);
      })
      .catch((err) => {
        console.error("Erro ao buscar receita:", err);
        setCarregando(false);
      });
    }, [id]);

    if (carregando) return <p className="text-center py-20">Carregando receita...</p>;
    if (!receita) return <p className="text-center py-20">Receita não encontrada</p>;

  return (
    <div className='min-h-screen flex items-center'>
        <div className='max-w-5xl mx-auto px-6 py-20'>
            <div className=" bg-white p-6 relative">

                {/* Nome */}
                <h1 className="text-3xl mb-4">{receita.name}</h1>

                {/* Informações rápidas */}
                <div className="flex flex-wrap gap-6 text-sm mb-6">
                    <p className="flex items-center gap-2">
                        <img src={cozimento} alt="tempo" className="w-5 h-5" />
                        {receita.cookTimeMinutes}
                    </p>
                    <p className="flex items-center gap-2">
                        <img src={calorias} alt="calorias" className="w-5 h-5" />
                        {receita.caloriesPerServing}
                    </p>
                    <p className="flex items-center gap-2">
                        <img src={estrela} alt="avaliação" className="w-5 h-5" />
                        {receita.rating} ({receita.reviewCount})
                    </p>
                </div>

                {/* Imagem */}
                <img src={receita.image} alt={receita.name} className="w-full h-[25rem] object-cover rounded-lg mb-6" />

                {/* Ingredientes */}
                <h2 className="text-2xl p-4 mb-2">Ingredients</h2>
                <ul className="pl-1 mb-6 space-y-3">
                    {receita.ingredients.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                    <button onClick={() => {
                    
                        setCheckedItems((prev) => {
                        const updated = [...prev];
                        updated[idx] = !updated[idx];
                        return updated;
                        });
                    }}
                    className={`w-5 h-5 flex items-center justify-center rounded-full border-2 transition ${checkedItems[idx] ? "bg-[#f79f1a] border-[#f79f1a]" : "border-gray-400"}`}>
                    {checkedItems[idx] && <span className="w-2 h-2 rounded-full bg-white"></span>}
                    </button>

                    <span className={checkedItems[idx] ? "line-through text-gray-400" : ""}>
                        {item}
                    </span>
                    </li>
                    ))}
                </ul>

                {/* instruções */}
                <h2 className="text-2xl p-2 mb-4">Instructions</h2>
                <ol className='space-y-4 '>
                    {receita.instructions.map((step,idx) => (
                        <li key={idx} className='flex items-start gap-2 sm:gap-3'>
                            <span className='flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#f79f1a] text-white font-bold text-sm sm:text-base shrink-0'>
                                {idx + 1}
                            </span>
                            <p className='text-sm sm:text-base leading-relaxed flex-1'>
                                {step}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    </div>
  );
};

export default ReceitaDetalhe;