// Js/login.js

const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const btn = document.getElementById('btn'); 
const messageDiv = document.getElementById('message');

// Accesibilidad: que el mensaje se lea por lectores de pantalla
messageDiv.setAttribute('role', 'alert');
messageDiv.setAttribute('aria-live', 'polite');

// Función de ayuda para mostrar mensajes
function showMessage(text, type = 'info') {
  messageDiv.textContent = text;
  messageDiv.className = type; // en CSS puedes dar estilo a .error y .success
}

// Regla: contraseña válida si tiene 5 o más caracteres
function isPasswordValid(pwd) {
  return pwd.length >= 5;
}

// Validación en vivo mientras el usuario escribe
passwordInput.addEventListener('input', () => {
  const pwd = passwordInput.value;
  if (!isPasswordValid(pwd)) {
    showMessage('La contraseña debe tener al menos 5 caracteres.', 'error');
    btn.disabled = true;
  } else {
    showMessage('');
    btn.disabled = false;
  }
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Evita el envío/recarga por defecto

  const username = usernameInput.value.trim();
  const password = passwordInput.value; // OJO: no usamos trim() en contraseñas

  // 1) Verificación de longitud mínima
  if (!isPasswordValid(password)) {
    showMessage('La contraseña debe tener al menos 5 caracteres.', 'error');
    passwordInput.focus();
    return; // Detenemos el flujo si no cumple
  }

  // 2) Resto de "reglas" de tu ejemplo (simulación de login)
  if (username !== '' && password !== '') {
    showMessage('¡Login exitoso!', 'success');
    window.location.href = "html/dashboard.html";
  } else {
    showMessage('Login fallido. Inténtalo de nuevo.', 'error');
  }
});
