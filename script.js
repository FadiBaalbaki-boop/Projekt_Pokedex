const BASE_URL = 'https://pokeapi.co';
const LIMIT = 100;

let offset = 0;
let cachedPokemon = [];
let isLoading = false;
let currentPokemonIndex = 0;

async function init() {
    await loadMorePokemon();
}

async function loadMorePokemon() {
    if (isLoading) return;
    toggleLoadingState(true);
    try{
        await fetchAndRenderBatch();
    }catch(error) {
        console.error('Failed to load Pokemon:', error);
    }finally{
        toggleLoadingState(false);
    }
}

async function fetchAndRenderBatch() {
    const pokemonList = await fetchPokemonList();
    const detailedPokemon = await loadPokemonDetails(pokemonList);
    saveToCache(detailedPokemon);
    offset += LIMIT;
    renderPokemonList(detailedPokemon);
}

function toggleLoadingState(loading) {
    isLoading = loading;
    document.getElementById('loadingSpinner').hidden = !loading;
    document.getElementById('loadMoreBtn').disabled = loading;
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

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function searchPokemon() {
    let search = document.getElementById('searchIndex').value.trim().toLowerCase();

    if(search === "") return resetSearchView();
    if (search.trim().length >= 3){
       search =  search.trim().toLowerCase();
       let hit = filterPokemon(search);
       renderSearchResult(filterPokemon(search));
    }else{
       showSearchFeedback('Please enter at least 3 characters');
    }
}

function resetSearchView() {
    document.getElementById('pokemonList').innerHTML = "";
    document.getElementById('searchFeedback').hidden = true;
    document.getElementById('loadMoreBtn').hidden = false;
    renderPokemonList(cachedPokemon);
}

function showSearchFeedback(text) {
    let feedback = document.getElementById('searchFeedback');
    feedback.textContent = text;
    feedback.hidden = false;
}

function filterPokemon(search) {
    return cachedPokemon.filter(p => p.name.toLowerCase().includes(search));
}

function renderSearchResult(hit) {
    let list = document.getElementById('pokemonList');
    list.innerHTML = "";
    document.getElementById('loadMoreBtn').hidden = true;
    let feedback = document.getElementById('searchFeedback')
    if(hit.length === 0){
       feedback.hidden = false;
       feedback.textContent = "No Pokemon found";
    }else{
        feedback.hidden = true;
    }
    renderPokemonList(hit);
}

function findPokemonByID(id) {
    for (let i = 0; i < cachedPokemon.length; i++) {
        if(cachedPokemon[i].id === id)
            return cachedPokemon[i];   
    }
}

function openPokemonCard(id) {
  let openDialog = document.getElementById('pokemonDialog');
  let content = document.getElementById('dialogContent');
  let pokemon = findPokemonByID(id);
  if(!pokemon) return; 
  currentPokemonIndex = cachedPokemon.findIndex((pokemon) => pokemon.id === id);
  content.innerHTML = getPokemonDialogTemplate(pokemon);
    openDialog.showModal();
}

function closePokemonDialog() {
    let openDialog = document.getElementById('pokemonDialog');
    openDialog.close();
}

function closeDialogOnBackground(event){
    if (event.target.id === "pokemonDialog"){
        closePokemonDialog();
    }
}

function backPokemon() {
    let content = document.getElementById('dialogContent');
    currentPokemonIndex = currentPokemonIndex -1;

    if(currentPokemonIndex < 0){
        currentPokemonIndex = cachedPokemon.length - 1;
    }
    const pokemon = cachedPokemon[currentPokemonIndex];
    content.innerHTML = getPokemonDialogTemplate(pokemon);
}

function nextPokemon() {
    let content = document.getElementById('dialogContent');
    currentPokemonIndex = currentPokemonIndex +1;

    if(currentPokemonIndex >= cachedPokemon.length){
        cachedPokemon.length = currentPokemonIndex + 1;
    }
    const pokemon = cachedPokemon[currentPokemonIndex];
    content.innerHTML = getPokemonDialogTemplate(pokemon);
}

function showStatsTab(id) {
    let pokemon = findPokemonByID(id);
    document.getElementById('tabContent').innerHTML = getPokemonStatsTemplate(pokemon.stats);
}

function showMainTab(id) {
    let pokemon = findPokemonByID(id);
    document.getElementById('tabContent').innerHTML = getMainTabTemplate(pokemon);
}
