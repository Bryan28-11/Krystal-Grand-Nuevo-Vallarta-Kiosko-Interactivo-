// === admin.js ===
let datosCompletos = { zonas: [], extras: [] };
let zonaSeleccionadaId = null;

const selectZona = document.getElementById('selectZona');
const inputNombre = document.getElementById('zonaNombre');
const selectTipo = document.getElementById('zonaTipo');
const inputDesc = document.getElementById('zonaDesc');
const formZona = document.getElementById('formZona');
const statusMsg = document.getElementById('statusMsg');

// 1. Cargar las zonas desde el servidor
async function cargarZonasAdmin() {
  try {
    const res = await fetch('/api/zonas');
    datosCompletos = await res.json();

    selectZona.innerHTML = '';
    datosCompletos.zonas.forEach(zona => {
      const option = document.createElement('option');
      option.value = zona.id;
      option.textContent = `${zona.id}. ${zona.nombre}`;
      selectZona.appendChild(option);
    });

    // Cargar la primera zona por defecto
    if (datosCompletos.zonas.length > 0) {
      cargarDatosEnFormulario(datosCompletos.zonas[0].id);
    }
  } catch (err) {
    statusMsg.style.color = 'red';
    statusMsg.textContent = 'Error al cargar los datos del servidor.';
  }
}

// 2. Llenar los campos con los datos de la zona elegida
function cargarDatosEnFormulario(id) {
  zonaSeleccionadaId = Number(id);
  const zona = datosCompletos.zonas.find(z => z.id === zonaSeleccionadaId);

  if (zona) {
    inputNombre.value = zona.nombre;
    selectTipo.value = zona.tipo;
    inputDesc.value = zona.descripcion;
  }
}

// Escuchar cambios en el menú desplegable
selectZona.addEventListener('change', (e) => {
  cargarDatosEnFormulario(e.target.value);
});

// 3. Guardar cambios en el servidor Node.js (Render)
formZona.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Actualizar la zona modificada en la memoria local del script
  const zonaIndex = datosCompletos.zonas.findIndex(z => z.id === zonaSeleccionadaId);
  if (zonaIndex !== -1) {
    datosCompletos.zonas[zonaIndex].nombre = inputNombre.value;
    datosCompletos.zonas[zonaIndex].tipo = selectTipo.value;
    datosCompletos.zonas[zonaIndex].descripcion = inputDesc.value;
  }

  statusMsg.style.color = '#1C6E68';
  statusMsg.textContent = 'Guardando en la TV...';

  try {
    const res = await fetch('/api/guardar-zonas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datosCompletos)
    });

    const respuesta = await res.json();
    if (res.ok) {
      statusMsg.style.color = 'green';
      statusMsg.textContent = '¡Cambios guardados con éxito en la TV!';
      // Actualizar el texto del selector por si cambió el nombre de la zona
      selectZona.options[selectZona.selectedIndex].textContent = `${zonaSeleccionadaId}. ${inputNombre.value}`;
    } else {
      throw new Error(respuesta.error);
    }
  } catch (err) {
    statusMsg.style.color = 'red';
    statusMsg.textContent = 'Error al guardar los cambios.';
  }
});

// Inicializar
cargarZonasAdmin();

