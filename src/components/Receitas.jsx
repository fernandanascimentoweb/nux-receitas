import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom"; 
import cozimento from '../assets/mdi--clock-time-eight-outline 1.svg'
import calorias from '../assets/mdi--fire.svg'
import estrela from '../assets/mdi--star.svg'


const Receitas = () => {

    const [receitas, setReceitas] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        fetch("https://dummyjson.com/recipes")
            .then((res) => res.json())
            .then((data) => {
                setReceitas(data.recipes); 
                setCarregando(false);
            })
            .catch((err) => {
                console.error("Erro ao buscar receitas:", err);
                setCarregando(false);
            });
        }, []);

        if (carregando) return <p>Carregando receitas ...</p>;

  return (
    <div className='min-h-screen flex items-center'>
        <div className='max-w-7xl mx-auto px-6 py-20'>
            <div className='text-left'>
                <h1 className='text-2xl sm:text-3xl md:text-4xl mb-4 '>
                Discover, Create, Share
            </h1>
            <p className='text-sm mb-10'>
                Check out our popular recipes!
            </p>
            </div>

        {/* grid receitas */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {receitas.map((receita) => (
            <div key={receita.id} className='p-4 rounded-xl shadow-lg bg-white'>
                <img src={receita.image} alt={receita.name} className='w-[25rem] h-[25rem]  object-cover rounded-lg mb-3 '/>
                <h2 className='text-xl  mb-2'>
                    {receita.name}
                </h2>
                <div className='flex items-center gap-6'>
                    <p className='text-sm mt-2 flex items-center gap-2'>
                        <img src={cozimento} alt="cozimento" />{receita.cookTimeMinutes}</p>
                    <p className="text-sm mt-2 flex items-center gap-2">
                        <img src={calorias} alt="calorias" />{receita.caloriesPerServing}
                    </p>
                    <p className="text-sm mt-2 flex items-center gap-2">
                        <img src={estrela} alt="calorias" />{receita.rating} ({receita.reviewCount})
                    </p>
                </div>
                <div className='flex flex-col md:flex-row items-center gap-4 mt-4'>
                    <Link to={`/receita/${receita.id}`}>
                        <button className='flex gap-2 items-center px-6 py-1 rounded-xl bg-[#f79f1a] text-white hover:bg-[#f79f1a]/60 transition duration-300 cursor-pointer'>
                            View
                        </button>
                    </Link>
                    </div>
                
                    
            </div>
        ))}
    </div>
    </div>
    </div>
    
  );
};

export default Receitas;