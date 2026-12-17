function getPokemonCardTemplate(pokemon) {
    const image = pokemon.sprites.other['official-artwork'].front_default;
    const typesHtml = getPokemonTypesTemplate(pokemon.types);

    return`
        <li class="pokemon-card">
            <button type="button" aria-label="Open details for ${pokemon.name}">
            <span>#${pokemon.id}</span>
            <img src="${image}" alt="${pokemon.name}">
            <h3>${pokemon.name}</h3>
            <div class="pokemon-types">${typesHtml}</div>
            </button>
            </li>
            `;
}

function getPokemonTypesTemplate(types) {
    let html = "";

    for (let i = 0; i < types.length; i++) {
        const typeName = types[i].type.name;
        html += `<img class="type-icon" src="./assets/icons/${typeName}.svg" alt="${typeName}>`;  
    }
    return html;
}