
const form = document.getElementById('registration-form');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    try {

        const response = await fetch('/api/registrations', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                name: name,
                email: email
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error);
            return;
        }

        alert('Registration successful! Welcome to TechConnect.');

        form.reset();

    } catch (error) {

        console.error(error);

        alert('Unable to connect to the server.');

    }

});
