import React, { useState, useEffect } from "react";
import axios from "axios";

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const Card = ({ pokemon }) => {
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get(pokemon.url);
        setDetails(response.data);
      } catch (error) {
        console.error("Error fetching Pokémon details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [pokemon.url]);

  if (isLoading) {
    // Tampilkan skeleton/placeholder saat loading
    return (
      <div className="bg-gray-200 border border-gray-300 rounded-xl shadow-lg p-4 w-full aspect-square flex flex-col items-center justify-center animate-pulse">
        <div className="h-4 w-3/4 bg-gray-400 rounded mb-2"></div>
        <div className="h-24 w-24 bg-gray-400 rounded-full"></div>
      </div>
    );
  }

  // Gunakan sprite resmi, atau fallback ke sprite default jika tidak ada
  const imageUrl =
    details?.sprites?.other["official-artwork"]?.front_default ||
    details?.sprites?.front_default;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 transform cursor-pointer overflow-hidden p-4 flex flex-col items-center justify-between group">
      {/* Gambar Pokémon */}
      <div className="w-full h-auto flex justify-center items-center p-2">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain group-hover:rotate-2 transition-transform duration-500"
          />
        ) : (
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 text-xs">
            No Image
          </div>
        )}
      </div>

      {/* Nama Pokémon */}
      <h3 className="text-lg font-semibold text-poke-dark mt-2 p-1 bg-poke-yellow/50 rounded-full px-4 border-b-2 border-poke-yellow group-hover:bg-poke-yellow transition-colors duration-300">
        {capitalize(pokemon.name)}
      </h3>
    </div>
  );
};

export default Card;
