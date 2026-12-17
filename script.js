const BASE_URL = 'https://pokeapi.co';
const LIMIT = 20;

let offset = 0;
let cachedPokemon = [];
let isLoading = false;

async function init() {
    try{
    const pokemonList = await fetchPokemonList();
    const detailedPokemon = await loadPokemonDetails(pokemonList);
    saveToCache(detailedPokemon);
    offset += LIMIT;
    renderPokemonList(detailedPokemon);
    }catch(error) {
        console.error('Failed to load Pokemon:', error);
    }
}

function saveToCache(pokemonArray) {
    for (let i = 0; i < pokemonArray.length; i++) {
        cachedPokemon.push(pokemonArray[i]); 
    }
}

async function fetchPokemonList() {
    const url = `${BASE_URL}/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.results;
}

async function loadPokemonDetails(pokemonList) {
    const pokemonRequest = [];

    for (let i = 0; i < pokemonList.length; i++) {
        pokemonRequest.push(getPokemonDetails(pokemonList[i].url));  
    }
    return await Promise.all(pokemonRequest);
}

async function getPokemonDetails(url) {
    const response = await fetch(url);
    return await response.json(); 
}

function renderPokemonList(pokemonArray) {
   let  pokemonListRef = document.getElementById('pokemonList');
    let cardsHtml = "";
    for (let i = 0; i < pokemonArray.length; i++) {
        cardsHtml += getPokemonCardTemplate(pokemonArray[i]);  
    }
    pokemonListRef.innerHTML += cardsHtml;
}
