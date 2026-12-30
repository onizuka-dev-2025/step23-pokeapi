// アレンジ: 各言語の名前の配列から、日本語の名前を取り出す
const getJapaneseName = (speciesData) => {
  if (!speciesData) return "";
  const nameItem = speciesData.names.find(item => item.language.name === "ja-Hrkt")
    || speciesData.names.find(item => item.language.name === "ja");
  return nameItem ? nameItem.name : "";
}

export const extractData = (pokemonData, speciesData) => {
  const id = pokemonData.id;
  const name = pokemonData.name;
  const img = pokemonData.sprites.front_default
  const types = [];
  pokemonData.types.forEach(typeItem => {
    types.push(typeItem.type.name);
  });
  // アレンジ: 日本語の名前、高さ、重さ
  const japaneseName = getJapaneseName(speciesData);
  const height = pokemonData.height / 10; // APIの値はデシメートル。10で割ってメートルにする
  const weight = pokemonData.weight / 10; // APIの値はヘクトグラム。10で割ってキログラムにする
  return {id, name, img, types, japaneseName, height, weight}
}

export const showData = (data) => {
  const htmlData = `<dl>
    <dt>Name: ${data.name}</dt>
    <dd>日本語名: ${data.japaneseName}</dd>
    <dd><img src="${data.img}" alt=""></dd>
    <dd>ID: ${data.id}</dd>
    <dd>Types: ${data.types.join(", ")}</dd>
    <dd>Height: ${data.height} m</dd>
    <dd>Weight: ${data.weight} kg</dd>
  </dl>`
  document.querySelector("#js-result").innerHTML = htmlData;
}
