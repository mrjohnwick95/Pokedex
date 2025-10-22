function searchPokemon() {
  const name = document.getElementById('searchInput').value.toLowerCase();
  const card = document.getElementById('pokemonCard');
  card.style.display = 'none';
  card.innerHTML = '';

  fetch(`/api/pokemon?name=${name}`)
    .then(res => {
      if (!res.ok) throw new Error('No encontrado');
      return res.json();
    })
    .then(data => {
      card.innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.image}" alt="${data.name}" />
        <p><strong>Altura:</strong> ${data.height}</p>
        <p><strong>Peso:</strong> ${data.weight}</p>
        <p><strong>Tipo:</strong> ${data.types.join(', ')}</p>
      `;
      card.style.display = 'block';
    })
    .catch(() => {
      card.innerHTML = `<p>❌ Pokémon no encontrado</p>`;
      card.style.display = 'block';
    });
}