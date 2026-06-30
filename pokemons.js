let turno = false;
//CREAR LOS POKEMONS
let P1 = document.getElementById("Pokemon1");
let P2 = document.getElementById("Pokemon2");
let P3 = document.getElementById("Pokemon3");
let P4 = document.getElementById("Pokemon4");
let P5 = document.getElementById("Pokemon5");
let P6 = document.getElementById("Pokemon6");
let P7 = document.getElementById("Pokemon7");
let P8 = document.getElementById("Pokemon8");

//Creamos el JSON para los pokemons al pinchar en ellos
P1.addEventListener("click", function () {
  console.log("charmander");
  if (turno) {
    localStorage.setItem("PokemonJ1", "P1");
  } else {
    localStorage.setItem("PokemonJ2", "P1");
  }
  turno = !turno;
});

P2.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P2");
  } else {
    localStorage.setItem("PokemonJ2", "P2");
  }
  turno = !turno;
});

P3.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P3");
  } else {
    localStorage.setItem("PokemonJ2", "P3");
  }
  turno = !turno;
});

P4.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P4");
  } else {
    localStorage.setItem("PokemonJ2", "P4");
  }
  turno = !turno;
});

P5.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P5");
  } else {
    localStorage.setItem("PokemonJ2", "P5");
  }
  turno = !turno;
});

P6.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P6");
  } else {
    localStorage.setItem("PokemonJ2", "P6");
  }
  turno = !turno;
});

P7.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P7");
  } else {
    localStorage.setItem("PokemonJ2", "P7");
  }
  turno = !turno;
});

P8.addEventListener("click", function () {
  if (turno) {
    localStorage.setItem("PokemonJ1", "P8");
  } else {
    localStorage.setItem("PokemonJ2", "P8");
  }
  turno = !turno;
});

//ELIMINAR LOS POKEMONS
let eliminar = document.getElementById("eliminar");

window.onload = function () {
  console.log("eliminar");
  localStorage.removeItem("PokemonJ1");
  localStorage.removeItem("PokemonJ2");
};