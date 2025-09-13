const express = require("express");
const router = express.Router();
const { listPokemon, savePokemon } = require("../controllers/pokeController");

// GET listado y formulario
router.get("/", listPokemon);

// POST guardar nuevo pokemon
router.post("/", savePokemon);

module.exports = router;
