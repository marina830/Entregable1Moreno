const diasDisponibles = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
const horarios = ["9:00", "10:30", "13:30", "15:00"];
const secciones = ["Historietas", "canciones con marionetas", "Cuentos variados", "Poesías"];
let reservas = [];

function solicitarReserva() {
  let nombre = prompt("Coloca tu nombre:");
  let dia = prompt("Coloca el día para reservar (Lunes a Viernes):");
  let horario = prompt("Coloca el horario que deseas (9:00, 10:30, 13:30, 15:00):");
  let seccion = prompt("Ingrese la sección de lectura (Cuentos, Ciencia, Historieta, Poesía):");

  if (!diasDisponibles.includes(dia) || !horarios.includes(horario) || !secciones.includes(seccion)) {
    alert("Alguno de los datos ingresados no es válido. Por favor, intenta nuevamente.");
    return;
  }

  let reserva = { nombre, dia, horario, seccion };
  reservas.push(reserva);

  alert(`Reserva registrada con éxito para ${nombre}.\nDía: ${dia}\nHorario: ${horario}\nSección: ${seccion}`);
}

function mostrarReservas() {
  if (reservas.length === 0) {
    alert("No hay reservas registradas.");
    return;
  }

  console.log("📚 LISTADO DE RESERVAS 📚");
  reservas.forEach((reserva, index) => {
    console.log(`${index + 1}. ${reserva.nombre} - ${reserva.dia} - ${reserva.horario} - ${reserva.seccion}`);
  });
}

function buscarPorDia() {
  let diaBuscado = prompt("¿Qué día desea consultar?");
  let filtradas = reservas.filter(reserva => reserva.dia === diaBuscado);

  if (filtradas.length === 0) {
    alert(`No hay reservas para el día ${diaBuscado}.`);
  } else {
    alert(`Reservas para el día ${diaBuscado}:`);
    filtradas.forEach(r => {
      console.log(`${r.nombre} - ${r.horario} - ${r.seccion}`);
    });
  }
}

alert("Bienvenidos a las Reservas de la Biblioteca lectores de cuentos");

let continuar = true;

while (continuar) {
  let opcion = prompt(
    "Elija una opción:\n1. Hacer una nueva reserva\n2. Ver todas las reservas\n3. Buscar reservas por día\n4. Salir"
  );

  switch (opcion) {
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
      alert("Opción inválida. Intente de nuevo.");
  }
}
S