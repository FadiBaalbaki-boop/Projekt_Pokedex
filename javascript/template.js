function getPokemonCardTemplate(pokemon) {
    const image = pokemon.sprites.other['official-artwork'].front_default;
    const typesHtml = getPokemonTypesTemplate(pokemon.types);
    const colorTyp = pokemon.types[0].type.name;

    return`
        <li class="pokemon-card">
            <button type="button" onclick="openPokemonCard(${pokemon.id})" class="type-${colorTyp}" aria-label="Open details for ${pokemon.name}">
            <div class="card-header">
                <span class="bold">#${pokemon.id}</span>
                <h3 class="bold">${pokemon.name}</h3>
            </div>
            <img src="${image}" alt="${pokemon.name}">
            <div class="pokemon-types">${typesHtml}</div>
            </button>
            </li>
            `;
}

function getPokemonTypesTemplate(types) {
    let html = "";

    for (let i = 0; i < types.length; i++) {
        const typeName = types[i].type.name;
        html += `<img class="type-icon" src="./assets/icons/${typeName}.svg" alt="${typeName}">`;  
    }
    return html;
}

function getPokemonDialogTemplate(pokemon) {
    const image = pokemon.sprites.other['official-artwork'].front_default;
    const typesHtml = getPokemonTypesTemplate(pokemon.types);
    const colorTyp = pokemon.types[0].type.name;
    return`
    <div>
        <div class="card-header">
                <span class="bold">#${pokemon.id}</span>
                <h3 class="bold">${pokemon.name}</h3>
        </div>
            <img src="${image}" alt="${pokemon.name}">
        <div class="pokemon-types">${typesHtml}

        </div>
    </div>
    `
}