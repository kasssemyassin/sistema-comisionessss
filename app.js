let usuarios = [];

function agregarUsuario() {
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const comision = document.getElementById("comision").value.trim();

  if (nombre === "" || email === "" || comision === "") {
    alert("Completa todos los campos");
    return;
  }

  const usuario = {
    id: Date.now(),
    nombre,
    email,
    comision: Number(comision)
  };

  usuarios.push(usuario);

  limpiarInputs();
  renderizarTabla();
}

function renderizarTabla() {
  const tabla = document.getElementById("tablaUsuarios");
  tabla.innerHTML = "";

  let total = 0;

  usuarios.forEach(u => {
    total += u.comision;

    tabla.innerHTML += `
      <tr>
        <td>${u.nombre}</td>
        <td>${u.email}</td>
        <td>${u.comision}</td>
        <td><button onclick="eliminarUsuario(${u.id})">Eliminar</button></td>
      </tr>
    `;
  });

  document.getElementById("total").innerText = total;
}

function eliminarUsuario(id) {
  usuarios = usuarios.filter(u => u.id !== id);
  renderizarTabla();
}

function limpiarInputs() {
  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("comision").value = "";
}
