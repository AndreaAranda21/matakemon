//CREAR LOS ENTRADORES
let E1 = document.getElementById("entrenador1");
let E2 = document.getElementById("entrenador2");
let E3 = document.getElementById("entrenador3");
let E4 = document.getElementById("entrenador4");
let E5 = document.getElementById("entrenador5");
let E6 = document.getElementById("entrenador6");

//Creamos el JSON para los entrenadores al pinchar en ellos
E1.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E1");
});

E2.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E2");
});

E3.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E3");
});

E4.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E4");
});

E5.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E5");
});

E6.addEventListener("click", function () {
    localStorage.setItem("Entrenador", "E6");
});


//ELIMINAR LOS ENTRENADORES
let eliminar = document.getElementById("eliminar");

window.onload = function () {
    console.log("eliminar");
    localStorage.removeItem("Entrenador");
};


