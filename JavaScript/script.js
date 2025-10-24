// 🪄 Script JavaScript para mostrar mensaje de bienvenida dinámico

window.addEventListener('DOMContentLoaded', () => {
  const mensaje = document.createElement('div');
  mensaje.textContent = "✨ ¡Bienvenido a la página de Saris! ✨";
  mensaje.style.position = 'fixed';
  mensaje.style.bottom = '20px';
  mensaje.style.right = '20px';
  mensaje.style.backgroundColor = '#6f4e37';
  mensaje.style.color = '#fff';
  mensaje.style.padding = '10px 20px';
  mensaje.style.borderRadius = '20px';
  mensaje.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
  mensaje.style.fontSize = '16px';
  mensaje.style.transition = 'opacity 1s';
  document.body.appendChild(mensaje);


  // Desaparece después de unos segundos
  setTimeout(() => {
    mensaje.style.opacity = '0';
  }, 4000);

  // Elimina el elemento del DOM
  setTimeout(() => {
    mensaje.remove();
  }, 5500);
});

// Script para abrir imágenes en grande (Lightbox)
const lightbox = document.getElementById('lightbox');
const imagenAmpliada = document.getElementById('imagen-ampliada');
const caption = document.getElementById('caption');
const cerrar = document.querySelector('.cerrar');
const imagenes = document.querySelectorAll('.imagen');

imagenes.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    imagenAmpliada.src = img.src;
    caption.textContent = img.alt;
  });
});

cerrar.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

console.log("JavaScript conectado correctamente ✨");
alert("¡Bienvenido a la página de Saris!");