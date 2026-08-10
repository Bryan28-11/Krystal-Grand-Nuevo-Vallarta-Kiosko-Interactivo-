// === mapa.js ===
// Carga las zonas desde el servidor Node.js (/api/zonas) y dibuja los marcadores sobre el mapa

const contenedor = document.getElementById('mapaContenedor');
const infoPanel = document.getElementById('infoPanel');
const infoOverlay = document.getElementById('infoOverlay');
const infoTipo = document.getElementById('infoTipo');
const infoNombre = document.getElementById('infoNombre');
const infoDesc = document.getElementById('infoDesc');
const infoCerrar = document.getElementById('infoCerrar');

const ETIQUETAS_TIPO = {
  servicio: 'Servicio',
  restaurante: 'Restaurante',
  bar: 'Bar',
  alberca: 'Alberca',
  actividad: 'Actividad'
};

function abrirInfo(nombre, tipo, descripcion){
  infoTipo.textContent = ETIQUETAS_TIPO[tipo] || 'Información';
  infoNombre.textContent = nombre;
  infoDesc.textContent = descripcion;
  infoPanel.classList.add('activo');
  infoOverlay.classList.add('activo');
}

function cerrarInfo(){
  infoPanel.classList.remove('activo');
  infoOverlay.classList.remove('activo');
}

if (infoCerrar) infoCerrar.addEventListener('click', cerrarInfo);
if (infoOverlay) infoOverlay.addEventListener('click', cerrarInfo);

function crearMarcador({x, y}, claseExtra, contenidoHTML, onClick){
  const marcador = document.createElement('div');
  marcador.className = `marcador ${claseExtra}`;
  marcador.style.left = `${x}%`;
  marcador.style.top = `${y}%`;
  marcador.innerHTML = contenidoHTML;
  if (onClick) marcador.addEventListener('click', onClick);
  contenedor.appendChild(marcador);
}

// === Carga dinámica desde la API de Render con Auto-Refresh ===
let datosActualesString = "";

async function cargarYRenderizarZonas() {
  try {
    // Agregamos timestamp para evadir la caché del navegador de la TV
    const res = await fetch(`/api/zonas?v=${Date.now()}`);
    if (!res.ok) throw new Error('Error al responder el servidor');
    
    const datos = await res.json();
    const datosString = JSON.stringify(datos);

    // Solo redibujamos el mapa si los datos cambiaron desde el admin
    if (datosString !== datosActualesString) {
      datosActualesString = datosString;

      // Limpiar marcadores anteriores manteniendo la imagen de fondo
      contenedor.innerHTML = '<img src="../img/mapa-hotel.png" alt="Mapa del hotel" class="mapa-imagen">';

      // Puntos numerados principales (1-20)
      if (datos.zonas) {
        datos.zonas.forEach(zona => {
          crearMarcador(
            zona,
            `marcador--${zona.tipo}`,
            zona.id,
            () => abrirInfo(zona.nombre, zona.tipo, zona.descripcion)
          );
        });
      }

      // Extras: sanitarios y punto romántico
      if (datos.extras) {
        datos.extras.forEach(extra => {
          const icono = extra.tipo === 'romantico' ? '♥' : '🚻';
          crearMarcador(
            extra,
            `marcador--${extra.tipo}`,
            icono,
            () => abrirInfo(
              extra.nombre,
              extra.tipo,
              extra.tipo === 'romantico'
                ? 'Un rincón especial frente al mar, ideal para una foto o un momento romántico.'
                : 'Sanitarios disponibles para huéspedes.'
            )
          );
        });
      }
    }
  } catch (err) {
    console.error('Error al cargar zonas desde la API:', err);
  }
}

// Carga inicial al abrir la página
cargarYRenderizarZonas();

// Consultar cambios automáticamente cada 30 segundos para la TV táctil
setInterval(cargarYRenderizarZonas, 30000);