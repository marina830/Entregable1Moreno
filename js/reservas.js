// ----- Variables y Arrays -----
const diasDisponibles = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
const horarios = ["9:00", "10:30", "13:30", "15:00"];
const secciones = ["Historietas", "Canciones con marionetas", "Cuentos variados", "Poesías"];
let reservas = [];

// Pasa a minúsculas y quita tildes y espacios de más,
// así "miercoles", "MIÉRCOLES" o " Miércoles " cuentan como la misma opción.
function normalizar(texto) {
  return (texto ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Busca la opción escrita dentro de una lista y devuelve cómo está escrita en la lista.
// Acepta también el número de la opción (1, 2, 3...).
function buscarOpcion(lista, ingresado) {
  const numero = parseInt(ingresado, 10);
  if (numero >= 1 && numero <= lista.length && String(numero) === normalizar(ingresado)) {
    return lista[numero - 1];
  }
  return lista.find(opcion => normalizar(opcion) === normalizar(ingresado));
}

function listarOpciones(lista) {
  return lista.map((opcion, i) => `${i + 1}. ${opcion}`).join("\n");
}

// ----- Función 1: Ingresar Datos -----
function solicitarReserva() {
  const nombre = prompt("Escribí tu nombre:");
  if (!nombre || !nombre.trim()) {
    alert("El nombre es obligatorio.");
    return;
  }

  const dia = buscarOpcion(diasDisponibles, prompt(`¿Qué día querés reservar?\n${listarOpciones(diasDisponibles)}`));
  if (!dia) {
    alert("Ese día no está disponible. Elegí de lunes a viernes.");
    return;
  }

  const horario = buscarOpcion(horarios, prompt(`¿En qué horario?\n${listarOpciones(horarios)}`));
  if (!horario) {
    alert("Ese horario no está disponible.");
    return;
  }

  const seccion = buscarOpcion(secciones, prompt(`¿Qué sección de lectura?\n${listarOpciones(secciones)}`));
  if (!seccion) {
    alert("Esa sección no existe.");
    return;
  }

  const ocupado = reservas.some(r => r.dia === dia && r.horario === horario && r.seccion === seccion && normalizar(r.nombre) === normalizar(nombre));
  if (ocupado) {
    alert("Ya tenías esa misma reserva registrada.");
    return;
  }

  // Procesamiento
  const reserva = { nombre: nombre.trim(), dia, horario, seccion };
  reservas.push(reserva);

  alert(`Reserva registrada con éxito para ${reserva.nombre}.\nDía: ${dia}\nHorario: ${horario}\nSección: ${seccion}`);
}

// ----- Función 2: Mostrar todas las reservas -----
function mostrarReservas() {
  if (reservas.length === 0) {
    alert("No hay reservas registradas.");
    return;
  }

  const listado = reservas
    .map((r, i) => `${i + 1}. ${r.nombre} - ${r.dia} - ${r.horario} - ${r.seccion}`)
    .join("\n");

  console.log("📚 LISTADO DE RESERVAS 📚\n" + listado);
  alert(`Reservas registradas:\n${listado}`);
}

// ----- Función 3: Buscar reservas por día -----
function buscarPorDia() {
  const dia = buscarOpcion(diasDisponibles, prompt(`¿Qué día querés consultar?\n${listarOpciones(diasDisponibles)}`));
  if (!dia) {
    alert("Ese día no es válido.");
    return;
  }

  const filtradas = reservas.filter(r => r.dia === dia);

  if (filtradas.length === 0) {
    alert(`No hay reservas para el ${dia}.`);
    return;
  }

  const listado = filtradas.map(r => `${r.nombre} - ${r.horario} - ${r.seccion}`).join("\n");
  console.log(`Reservas para el ${dia}:\n${listado}`);
  alert(`Reservas para el ${dia}:\n${listado}`);
}

// ----- Ejecución / Interacción -----
alert("Bienvenidos a las Reservas de la Biblioteca Lectores de Cuentos");

let continuar = true;

while (continuar) {
  const opcion = prompt(
    "Elegí una opción:\n1. Hacer una nueva reserva\n2. Ver todas las reservas\n3. Buscar reservas por día\n4. Salir"
  );

  switch (opcion === null ? "4" : opcion.trim()) {
    case "1":
      solicitarReserva();
      break;
    case "2":
      mostrarReservas();
      break;
    case "3":
      buscarPorDia();
      break;
    case "4":
      continuar = false;
      alert("¡Gracias por utilizar el simulador!");
      break;
    default:
      alert("Opción inválida. Probá de nuevo.");
  }
}
