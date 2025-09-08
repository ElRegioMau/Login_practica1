const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Leer usuarios previos del localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    // Agregar nuevo usuario
    users.push({ username, password });
    // Guardar en localStorage
    localStorage.setItem("users", JSON.stringify(users));
    // Redirigir al dashboard
    window.location.href = "html/dashboard.html";
});
