const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', async (e) => {
  e.preventDefault();

  const datos = {
    nombre: document.getElementById('nombre').value,
    categoria: document.getElementById('categoria').value,
    mensaje: document.getElementById('mensaje').value
  };

  try {
    const respuesta = await fetch('/api/sugerencias', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (respuesta.ok) {
      alert('¡Gracias! Su sugerencia ha sido enviada.');
      formulario.reset();
    } else {
      alert(`Error: ${resultado.error}`);
    }
  } catch (error) {
    console.error('Error al enviar la petición:', error);
    alert('Ocurrió un error al conectar con el servidor.');
  }
});