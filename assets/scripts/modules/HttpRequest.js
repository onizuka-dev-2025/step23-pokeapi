import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://pokeapi.co/api/v2/pokemon/',
  timeout: 5000,
});

// ポケモンの基本データ（ID・画像・タイプ・高さ・重さ）を取得する
export const getPokemonData = async (pokeName) => {
  try {
    const response = await instance.get(pokeName);
    return response.data;
  } catch (error) {
    console.error(error);
    alert("Pokemon not found");
  }
}

// アレンジ: 日本語の名前が入っているデータ（pokemon-species）を取得する
export const getSpeciesData = async (speciesUrl) => {
  try {
    const response = await axios.get(speciesUrl, { timeout: 5000 });
    return response.data;
  } catch (error) {
    console.error(error);
    // 失敗しても、英語名だけで表示を続ける
    return null;
  }
}
