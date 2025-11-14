import axios from "axios";

export const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export const fetchPokemonList = async (url, limit = 12) => {
  const urlWithLimit = url.includes("?") ? url : `${url}?limit=${limit}`;

  const response = await axios.get(urlWithLimit);
  return response.data;
};
