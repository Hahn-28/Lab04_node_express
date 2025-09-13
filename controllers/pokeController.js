// "Base de datos" en memoria para Pokémon
const pokemonList = [];

// GET /pokemon
const listPokemon = (req, res) => {
  res.render("pokemon", {
    title: "Pokémon",
    pokemonList,
    form: {},
    error: null,
  });
};

// POST /pokemon
const savePokemon = (req, res) => {
  let { name, type, category, debilidad, img } = req.body;

  // Normalizar valores
  name = (name || "").trim();
  type = (type || "").trim();
  category = (category || "").trim();
  debilidad = (debilidad || "").trim();
  img = (img || "").trim();

  // Validación mínima
  if (!name || !type) {
    return res.status(400).render("pokemon", {
      title: "Pokémon",
      pokemonList,
      error: "Nombre y tipo son obligatorios",
      form: { name, type, category, debilidad, img },
    });
  }

  pokemonList.push({ name, type, category, debilidad, img });
  res.redirect("/pokemon");
};

module.exports = {
  listPokemon,
  savePokemon,
};
