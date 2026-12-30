import '../styles/style.css';
import { getPokemonData, getSpeciesData } from './modules/HttpRequest';
import { extractData, showData } from './modules/PokemonData';

const getInputName = (e) => {
  const form = new FormData(e.target);
  const pokeName = form.get("pokeName").trim().toLowerCase();
  return pokeName;
}

const submitHandler = async (e) => {
  e.preventDefault();
  const inputName = getInputName(e);
  const pokemonData = await getPokemonData(inputName);
  if (!pokemonData) return; // 見つからなかったときは、ここで終わる

  // アレンジ: 日本語の名前を取るために、もう1つのAPIを呼ぶ
  const speciesData = await getSpeciesData(pokemonData.species.url);
  const extractedData = extractData(pokemonData, speciesData);
  showData(extractedData);
}

document.querySelector("#js-form").addEventListener("submit", (e) => submitHandler(e));
