
const form = document.getElementById('login-form');
const errorMessage = document.getElementById('login-error');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    errorMessage.textContent = '';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            errorMessage.textContent = data.error;
            return;
        }

        window.location.href = '/dashboard';

    } catch (error) {

        console.error(error);
        errorMessage.textContent = 'Unable to connect to the server.';

    }
});
