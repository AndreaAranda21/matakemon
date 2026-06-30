//---JUGADOR 1---
//VARIABLES
//Borramos el localStorage del ganador para que no se quede guardado
localStorage.removeItem("ganador");
//Turno del jugador
let turnoJugador = Math.random() < 0.5;
//Variable auxiliar para el dado obtenido
let aux;
//Contenedor para la imagen de lanzar el dado
let contenedorImagen = document.getElementById("lanzarDado");
//Clases para las casillas de las filas del primer jugador
let casillas_fila_1 = document.getElementsByClassName("Fila1");
let casillas_fila_2 = document.getElementsByClassName("Fila2");
let casillas_fila_3 = document.getElementsByClassName("Fila3");
//Arrays para guardar los dados del jugador uno (por filas)
let dados_fila_1 = [];
let dados_fila_2 = [];
let dados_fila_3 = [];
//Math.random para saber que dado sale al tirar
let valorDado;
//Variable para saber si se ha colocado el dado o no
let dadoTirado = false;
//Id de cada fila del primer jugador
let fila1_id = document.getElementById("fila1");
let fila2_id = document.getElementById("fila2");
let fila3_id = document.getElementById("fila3");
//Puntuaciones de cada fila
let puntuacion1 = document.getElementById("puntuacion_1");
let puntuacion2 = document.getElementById("puntuacion_2");
let puntuacion3 = document.getElementById("puntuacion_3");
//Puntuacion por fila
let total_fila_1 = 0;
let total_fila_2 = 0;
let total_fila_3 = 0;
//Puntuacion total
let total_filas_sumadas = 0;
//Mostrar la puntuacion final
let totalFinalJ1 = document.getElementById("totalJ1");
//Creamos las variables del circulo
let circuloJ1 = document.getElementById("circulo_jugador1");
//Variables relacionadas con el sonido
let tirardadoaudio = new Audio("./audio/tirar.mp3");
let colocardadoaudio = new Audio("./audio/colocar.mp3");
let erroraudio = new Audio("./audio/error.mp3");

//FUNCIONES
//Funcion para tirar el dado
function tirarDado() {
  valorDado = Math.floor(Math.random() * 6) + 1;

  //aux para la imagen del dado
  aux = `url(imagenes/Dados/dice${valorDado}.png)`;
  //imagen del dado en la casilla de lanzar dado
  contenedorImagen.style.backgroundImage = aux;

  dadoTirado = true;
}

//Funcion para calcular la puntuacion por fila del jugador 1
function calcularPuntuacion(array) {
  let puntuacion = 0;

  //recorremos cada número en el array
  for (let i = 0; i < array.length; i++) {
    let num = array[i];
    let veces = 0;

    //contamos cuántas veces aparece el número en el array
    for (let j = 0; j < array.length; j++) {
      if (array[j] === num) {
        veces++;
      }
    }
    //multiplicamos el número por las veces que aparece y lo sumamos a la puntuación
    puntuacion += num * veces;
  }

  return puntuacion;
}

//Funcion para eliminar el dado
function eliminarDado(arrayObjetivo, arrayPropio, casillasObjetivo) {
  let valorAEliminar = arrayPropio[arrayPropio.length - 1];

  for (let i = arrayObjetivo.length - 1; i >= 0; i--) {
    if (arrayObjetivo[i] === valorAEliminar) {
      arrayObjetivo.splice(i, 1); // eliminamos del array
      // eliminamos visualmente el dado de la casilla correspondiente
      actualizarImagenesFila(arrayObjetivo, casillasObjetivo);
    }
  }
}

//Funcion para calcular la puntuacion total del jugador 1
function resultadofinal() {
  total_filas_sumadas = total_fila_1 + total_fila_2 + total_fila_3;
  totalFinalJ1.innerHTML = `<p style="margin-top: 6px;">Puntos: ${total_filas_sumadas}<p>`;
  return console.log("Puntuación j1:", total_filas_sumadas);
}

// Funcion para cambiar el color del circulo dependiendo de quien sea el turno
function cambiarColorCirculo() {
  if (turnoJugador) {
    circuloJ1.style.backgroundColor = "rgb(129, 200, 126)";
    circuloJ2.style.backgroundColor = "white";
  } else {
    circuloJ1.style.backgroundColor = "white";
    circuloJ2.style.backgroundColor = "rgb(129, 200, 126)";
  }
}

//Funcion para actualizar las imagenes de los dados
function actualizarImagenesFila(array, casillas) {
  for (let i = 0; i < casillas.length; i++) {
    casillas[i].style.backgroundImage = "";
  }

  //condicional para alinear los dados a la izquierda o derecha
  let alinear;
  if (turnoJugador) {
    alinear = casillas.length - array.length; // alineado a la derecha
  } else {
    alinear = 0; // alineado a la izquierda
  }

  //bucle para actualizar las imagenes de los dados en las casillas
  for (let i = 0; i < array.length; i++) {
    let alineacionimagenes = alinear + i;
    if (casillas[alineacionimagenes]) {
      casillas[alineacionimagenes].style.backgroundImage = `url(imagenes/Dados/dice${array[i]}.png)`;
    }
  }
}

//Funcion para actualizar las puntuaciones
function actualizarTodasLasPuntuaciones() {
  //Calculamos la puntuación de cada fila
  total_fila_1 = calcularPuntuacion(dados_fila_1);
  total_fila_2 = calcularPuntuacion(dados_fila_2);
  total_fila_3 = calcularPuntuacion(dados_fila_3);

  total_fila_1_j2 = calcularPuntuacion_jugador2(dados_fila_1_j2);
  total_fila_2_j2 = calcularPuntuacion_jugador2(dados_fila_2_j2);
  total_fila_3_j2 = calcularPuntuacion_jugador2(dados_fila_3_j2);

  //Actualizamos las puntuaciones en el HTML
  puntuacion1_jugador2.innerHTML = `<p>${total_fila_1_j2}<p>`;
  puntuacion2_jugador2.innerHTML = `<p>${total_fila_2_j2}<p>`;
  puntuacion3_jugador2.innerHTML = `<p>${total_fila_3_j2}<p>`;

  puntuacion1.innerHTML = `<p>${total_fila_1}<p>`;
  puntuacion2.innerHTML = `<p>${total_fila_2}<p>`;
  puntuacion3.innerHTML = `<p>${total_fila_3}<p>`;

  resultadofinal();
  resultadofinal_jugador2();
  //si la suma de los tamaños de los 3 arrays es 9, se acaba el juego
  if (
    dados_fila_1.length + dados_fila_2.length + dados_fila_3.length === 9 ||
    dados_fila_1_j2.length + dados_fila_2_j2.length + dados_fila_3_j2.length ===
      9
  ) {
    verificarGanador();
  }
}

//Funcion para verificar al ganador
function verificarGanador() {
  //condicional para guardar el ganador en el localStorage
  if (total_filas_sumadas > total_filas_sumadas_j2) {
    localStorage.setItem("ganador", "Jugador 1");
    //cuando el usuario termina el test
    localStorage.setItem("score", total_filas_sumadas);
    //redireccionamos a la página de resultados
    window.location.href = "ganador.html";
  } else if (total_filas_sumadas < total_filas_sumadas_j2) {
    localStorage.setItem("ganador", "Jugador 2");
    localStorage.setItem("score", total_filas_sumadas_j2);
    //redireccionar a la página de resultados
    window.location.href = "ganador.html";
  } else {
    localStorage.setItem("ganador", "Empate");
  }

  window.location.href = "ganador.html";
}

//EVENTOS
//Evento para clickar en la casilla de lanzar dado
contenedorImagen.addEventListener("click", () => {
  //condicional para que no se vuelva a lanzar el dado sin colocarlo
  if (dadoTirado) return alert("Coloca el dado primero");
  //llamada a la función tirarDado
  tirarDado();
  tirardadoaudio.play();
});

//Evento para colocar el dado el las casillas de la fila 1 del jugador 1
fila1_id.addEventListener("click", function () {
  if (!turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_1.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 2 el valor del dado colocado
    for (let i = 2; i >= 0; i--) {
      if (casillas_fila_1[i].style.backgroundImage === "") {
        casillas_fila_1[i].style.backgroundImage = aux;
        dados_fila_1.push(valorDado);
        break;
      }
    }
    turnoJugador = false;
    cambiarColorCirculo();
    eliminarDado(dados_fila_1_j2, dados_fila_1, casillas_fila_1_j2);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//Evento para colocar el dado el las casillas de la fila 2 del jugador 1
fila2_id.addEventListener("click", function () {
  if (!turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_2.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 2 el valor del dado colocado
    for (let i = 2; i >= 0; i--) {
      if (casillas_fila_2[i].style.backgroundImage === "") {
        casillas_fila_2[i].style.backgroundImage = aux;
        dados_fila_2.push(valorDado);
        break;
      }
    }
    turnoJugador = false;
    cambiarColorCirculo();
    eliminarDado(dados_fila_2_j2, dados_fila_2, casillas_fila_2_j2);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//Evento para colocar el dado el las casillas de la fila 3 del jugador 1
fila3_id.addEventListener("click", function () {
  if (!turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_3.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 3 el valor del dado colocado
    for (let i = 2; i >= 0; i--) {
      if (casillas_fila_3[i].style.backgroundImage === "") {
        casillas_fila_3[i].style.backgroundImage = aux;
        dados_fila_3.push(valorDado);
        break;
      }
    }
    turnoJugador = false;
    cambiarColorCirculo();
    eliminarDado(dados_fila_3_j2, dados_fila_3, casillas_fila_3_j2);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//---JUGADOR 2--
//VARIABLES
//Clases para las casillas de las filas
let casillas_fila_1_j2 = document.getElementsByClassName("Fila1_jugador2");
let casillas_fila_2_j2 = document.getElementsByClassName("Fila2_jugador2");
let casillas_fila_3_j2 = document.getElementsByClassName("Fila3_jugador2");
//Arrays para guardar los dados del jugador dos (por filas)
let dados_fila_1_j2 = [];
let dados_fila_2_j2 = [];
let dados_fila_3_j2 = [];
//Id de cada fila del segundo jugador
let fila1_jugador2_id = document.getElementById("fila1_jugador2");
let fila2_jugador2_id = document.getElementById("fila2_jugador2");
let fila3_jugador2_id = document.getElementById("fila3_jugador2");
//Puntuaciones de cada fila
let puntuacion1_jugador2 = document.getElementById("puntuacion_1_jugador2");
let puntuacion2_jugador2 = document.getElementById("puntuacion_2_jugador2");
let puntuacion3_jugador2 = document.getElementById("puntuacion_3_jugador2");
//Puntuacion por fila
let total_fila_1_j2 = 0;
let total_fila_2_j2 = 0;
let total_fila_3_j2 = 0;
//Puntuacion total
let total_filas_sumadas_j2 = 0;
//Mostrar la puntuacion final
let totalFinalJ2 = document.getElementById("totalJ2");
//Creamos las variables del circulo
let circuloJ2 = document.getElementById("circulo_jugador2");

//FUNCIONES
//Funcion para calcular la puntuacion por fila del jugador 2
function calcularPuntuacion_jugador2(array_jugador2) {
  let puntuacion_jugador2 = 0;

  //recorremos cada número en el array
  for (let i = 0; i < array_jugador2.length; i++) {
    let num = array_jugador2[i];
    let veces = 0;

    //contamos cuántas veces aparece el número en el array
    for (let j = 0; j < array_jugador2.length; j++) {
      if (array_jugador2[j] === num) {
        veces++;
      }
    }
    //multiplicamos el número por las veces que aparece y lo sumamos a la puntuación
    puntuacion_jugador2 += num * veces;
  }

  return puntuacion_jugador2;
}

//Funcion para calcular la puntuacion total del jugador 2
function resultadofinal_jugador2() {
  total_filas_sumadas_j2 = total_fila_1_j2 + total_fila_2_j2 + total_fila_3_j2;
  totalFinalJ2.innerHTML = `<p style="margin-top: 6px;">Puntos: ${total_filas_sumadas_j2}</p>`;
  return console.log("Puntuacón j2", total_filas_sumadas_j2);
}

//EVENTOS
//Evento para colocar el dado el las casillas de la fila 1 del jugador 2
fila1_jugador2_id.addEventListener("click", function () {
  if (turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_1_j2.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 1 el valor del dado colocado
    for (let i = 0; i < 3; i++) {
      if (casillas_fila_1_j2[i].style.backgroundImage === "") {
        casillas_fila_1_j2[i].style.backgroundImage = aux;
        dados_fila_1_j2.push(valorDado);
        break;
      }
    }
    turnoJugador = true;
    cambiarColorCirculo();
    eliminarDado(dados_fila_1, dados_fila_1_j2, casillas_fila_1);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//Evento para colocar el dado el las casillas de la fila 2 del jugador 2
fila2_jugador2_id.addEventListener("click", function () {
  if (turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_2_j2.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 2 el valor del dado colocado
    for (let i = 0; i < 3; i++) {
      if (casillas_fila_2_j2[i].style.backgroundImage === "") {
        casillas_fila_2_j2[i].style.backgroundImage = aux;
        dados_fila_2_j2.push(valorDado);
        break;
      }
    }
    turnoJugador = true;
    cambiarColorCirculo();
    eliminarDado(dados_fila_2, dados_fila_2_j2, casillas_fila_2);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//Evento para colocar el dado el las casillas de la fila 3 del jugador 2
fila3_jugador2_id.addEventListener("click", function () {
  if (turnoJugador) {
    erroraudio.play();
    return;
  }
  //condicional para no poder volver a tirar el dado si la fila esta llena
  if (dados_fila_3_j2.length === 3) return;

  //condicional para que en el caso de colocar el dado haga:
  if (dadoTirado) {
    contenedorImagen.style.backgroundImage = "";

    colocardadoaudio.play();
    //bucle para añadir al array de la fila 3 el valor del dado colocado
    for (let i = 0; i < 3; i++) {
      if (casillas_fila_3_j2[i].style.backgroundImage === "") {
        casillas_fila_3_j2[i].style.backgroundImage = aux;
        dados_fila_3_j2.push(valorDado);
        break;
      }
    }
    turnoJugador = true;
    cambiarColorCirculo();
    eliminarDado(dados_fila_3, dados_fila_3_j2, casillas_fila_3);
    actualizarTodasLasPuntuaciones();
    dadoTirado = false;
  }
});

//Inicializamos la funcion cambiarColorCirculo
cambiarColorCirculo();

//AQUI ESTA TODO LO RELACIONADO CON LOS FONDOS DE LOS POKEMONS
//CAMBIAR LOS FONDOS SEGUN EL POKEMON
let poke1 = localStorage.getItem("PokemonJ1");
let poke2 = localStorage.getItem("PokemonJ2");

//cambiar fondo dependiendo del pokemon por localStorage
//OPTIMIZAR SI HAY TIEMPO
if (poke1 == "P1") {
  if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP1P2.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP1P3.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP1P4.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP1P5.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP1P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP1P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP1P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP1.png");
  }
} else if (poke1 == "P2") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P2.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP2P3.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP2P4.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP2P5.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP2P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP2P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP2P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP2.png");
  }
} else if (poke1 == "P3") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P3.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P3.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP3P4.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP3P5.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP3P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP3P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP3P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP3.png");
  }
} else if (poke1 == "P4") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P4.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P4.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP3P4.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP4P5.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP4P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP4P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP4P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP4.png");
  }
} else if (poke1 == "P5") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P5.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P5.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP3P5.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP4P5.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP5P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP5P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP5P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP5.png");
  }
} else if (poke1 == "P6") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P6.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P6.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP3P6.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP4P6.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP5P6.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP6P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP6P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP6.png");
  }
} else if (poke1 == "P7") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P7.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P7.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP3P7.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP4P7.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP5P7.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP6P7.png");
  } else if (poke2 == "P8") {
    cambiarFondo("imagenes/Fondos/FondoP7P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP7.png");
  }
} else if (poke1 == "P8") {
  if (poke2 == "P1") {
    cambiarFondo("imagenes/Fondos/FondoP1P8.png");
  } else if (poke2 == "P2") {
    cambiarFondo("imagenes/Fondos/FondoP2P8.png");
  } else if (poke2 == "P3") {
    cambiarFondo("imagenes/Fondos/FondoP3P8.png");
  } else if (poke2 == "P4") {
    cambiarFondo("imagenes/Fondos/FondoP4P8.png");
  } else if (poke2 == "P5") {
    cambiarFondo("imagenes/Fondos/FondoP5P8.png");
  } else if (poke2 == "P6") {
    cambiarFondo("imagenes/Fondos/FondoP6P8.png");
  } else if (poke2 == "P7") {
    cambiarFondo("imagenes/Fondos/FondoP7P8.png");
  } else {
    cambiarFondo("imagenes/Fondos/FondoP8.png");
  }
}

// Cambiar el fondo de la página dependiendo del pokemon
function cambiarFondo(url) {
  document.body.style.backgroundImage = `url(${url})`;
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundSize = "100% 100%";
  document.body.style.backgroundPosition = "center";
}

//Funcion para cambiar las fotos segun los pokemons seleccionados
function cambiarPokemon(j1, url) {
  if (j1) {
    document.getElementById("pokemonJ1").style.backgroundRepeat = "no-repeat";
    document.getElementById("pokemonJ1").style.backgroundSize = "100% 100%";
    document.getElementById("pokemonJ1").style.backgroundPosition = "center";
    document.getElementById("pokemonJ1").style.backgroundImage = `url(${url})`;
  } else {
    document.getElementById("pokemonJ2").style.backgroundRepeat = "no-repeat";
    document.getElementById("pokemonJ2").style.backgroundSize = "100% 100%";
    document.getElementById("pokemonJ2").style.backgroundPosition = "center";
    document.getElementById("pokemonJ2").style.backgroundImage = `url(${url})`;
  }
}

//Creamos las variables que solo tengan número del pokemon seleccionado (sin la P)
let num = poke1.substring(1); 
let num2 = poke2.substring(1);

cambiarPokemon(false, `imagenes/Pokemons/pokemon${num}.png`);
cambiarPokemon(true, `imagenes/Pokemons/pokemon${num2}.png`);