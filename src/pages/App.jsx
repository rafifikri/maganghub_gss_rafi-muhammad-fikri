import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import Card from "@/components/Card";
import Pagination from "@/components/Pagination";
import { BASE_URL, fetchPokemonList } from "@/services/api";

const App = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const pageSize = 12;

  const loadData = async (page) => {
    setLoading(true);
    try {
      const offset = (page - 1) * pageSize;
      const url = `${BASE_URL}?offset=${offset}&limit=${pageSize}`;

      const data = await fetchPokemonList(url, pageSize);

      setPokemonList(data.results);
      setTotalPages(Math.ceil(data.count / pageSize));
      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching Pokémon list:", error);
      alert(
        "Ups! Kami tidak bisa terhubung ke server Pokémon. Coba lagi nanti ya."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(1); // halaman awal
  }, []);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    loadData(page);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) loadData(currentPage + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) loadData(currentPage - 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-grow">
        <h2 className="text-2xl font-extrabold text-poke-dark mb-6 text-center border-b-4 border-poke-yellow pb-2">
          (Page Size: {pageSize})
        </h2>

        {loading ? (
          <div className="text-center text-poke-blue text-xl p-10">
            Memuat data Pokemon...
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
              {pokemonList.map((pokemon) => (
                <Card key={pokemon.name} pokemon={pokemon} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              goToPage={goToPage}
              goToNextPage={goToNextPage}
              goToPrevPage={goToPrevPage}
            />
          </>
        )}
      </main>

      <footer className="bg-poke-dark py-3 mt-auto">
        <p className="text-center text-sm text-gray-400">
          Data powered by{" "}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-poke-yellow hover:underline"
          >
            PokeAPI
          </a>
        </p>
      </footer>
    </div>
  );
};

export default App;
