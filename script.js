const BASE_URL = 'https://pokeapi.co';
const LIMIT = 20;

let offset = 0;
let cachedPokemon = [];
let isLoading = false;

function init(){

}


async function loadPokemonDetails(pokemonList){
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
