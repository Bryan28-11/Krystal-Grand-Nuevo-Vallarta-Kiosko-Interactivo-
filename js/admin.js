const ADMIN_PIN = "1234"; // Cambiar por clave o lógica deseada

document.getElementById('btn-login').addEventListener('click', () => {
  const pin = document.getElementById('pin-input').value;
  if (pin === ADMIN_PIN) {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('admin-panel').style.display = 'block';
    cargarDatos();
  } else {
    alert('PIN incorrecto');
  }
});

async function cargarDatos() {
  const localData = localStorage.getItem('kiosco_zonas');
  if (localData) {
    document.getElementById('json-editor').value = localData;
  } else {
    const res = await fetch('../data/zonas.json');
    const data = await res.json();
    document.getElementById('json-editor').value = JSON.stringify(data, null, 2);
  }
}

document.getElementById('btn-save').addEventListener('click', () => {
  try {
    const parsed = JSON.parse(document.getElementById('json-editor').value);
    localStorage.setItem('kiosco_zonas', JSON.stringify(parsed));
    alert('Datos guardados localmente');
  } catch (e) {
    alert('Error: El formato JSON no es válido.');
  }
});

document.getElementById('btn-export').addEventListener('click', () => {
  const data = document.getElementById('json-editor').value;
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'zonas.json';
  a.click();
});