function getPokemonCardTemplate(pokemon) {
    const image = pokemon.sprites.other['official-artwork'].front_default;
    const typesHtml = getPokemonTypesTemplate(pokemon.types);
    const colorTyp = pokemon.types[0].type.name;

    return`
        <li class="pokemon-card">
            <button type="button" onclick="openPokemonCard(${pokemon.id})" class="type-${colorTyp}" aria-label="Open details for ${pokemon.name}">
            <div class="card-header">
                <span class="bold">#${pokemon.id}</span>
                <h3 class="bold">${capitalize(pokemon.name)}</h3>
            </div>
            <img src="${image}" alt="${capitalize(pokemon.name)}">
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
    <div class="dialog-card type-${colorTyp}">
        <div class="card-header">
                <span class="bold">#${pokemon.id}</span>
                <h3 class="bold">${capitalize(pokemon.name)}</h3>
                <button class="close-dialog" type="button" onclick="closePokemonDialog()" aria-label="Close Dialog">
                    <img src="./assets/icons/Close.png" alt="close">
                </button>
        </div>
            <img class="pokemon-pic" src="${image}" alt="${capitalize(pokemon.name)}">
        <div class="pokemon-types">
        <button class="arrow" type="button" onclick="backPokemon()" aria-label="back">
            <img src="./assets/icons/Arrow-Left.png" alt="back">
        </button>
        <div>${typesHtml}</div>
        <button class="arrow" type="button" onclick="nextPokemon()" aria-label="next">
            <img src="./assets/icons/Arrow-Right.png" alt="next">
        </button>
        </div>
    </div>
    <div class="dialog-stats">${getPokemonStatsTemplate(pokemon.stats)}</div>
    `
}

function getPokemonStatsTemplate(stats) {
    let html="";
    for (let i = 0; i < stats.length; i++) {
        const statName = stats[i].stat.name;
        const statValue = stats[i].base_stat;
        html += `
        <div class="stat-row">
        <span>${statName}</span>
        <span>${statValue}</span>
        <progress value="${statValue}" max="200"></progress>
        </div>`;
    }
    return html;

    
}