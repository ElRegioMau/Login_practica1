const form = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const btn = document.getElementById('btn'); 
const messageDiv = document.getElementById('message');

form.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent the default form submission

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Simulate a login request
    if (username !== '' && password !== '') {
        messageDiv.textContent = 'Login successful!';
            
        window.location.href = "html/dashboard.html";
    } 
    else {
        messageDiv.textContent = 'Login failed. Please try again.';
    }

});

