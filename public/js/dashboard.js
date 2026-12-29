const registrationsBody = document.getElementById('registrations-body');
const totalCount = document.getElementById('total-count');
const logoutLink = document.getElementById('logout-link');


async function loadRegistrations() {

    try {

        const response = await fetch('/api/registrations');

        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }

        if (!response.ok) {
            throw new Error('Unable to load registrations.');
        }

        const registrations = await response.json();

        registrationsBody.replaceChildren();

        if (registrations.length === 0) {

            const row = document.createElement('tr');
            const cell = document.createElement('td');

            cell.colSpan = 3;
            cell.textContent = 'No registrations yet.';

            row.appendChild(cell);
            registrationsBody.appendChild(row);

            return;
        }

        registrations.forEach((registration) => {

            const row = document.createElement('tr');

            const nameCell = document.createElement('td');
            const emailCell = document.createElement('td');
            const dateCell = document.createElement('td');

            nameCell.textContent = registration.name;
            emailCell.textContent = registration.email;

            const date = new Date(
                registration.registration_date.replace(' ', 'T') + 'Z'
            );

            dateCell.textContent = date.toLocaleString();

            row.appendChild(nameCell);
            row.appendChild(emailCell);
            row.appendChild(dateCell);

            registrationsBody.appendChild(row);

        });

    } catch (error) {

        console.error(error);

        registrationsBody.textContent = 'Error loading registrations.';

    }
}

// Load registration count
async function loadCount() {

    try {

        const response = await fetch('/api/registrations/count');

        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }

        if (!response.ok) {
            throw new Error('Unable to load registration count.');
        }

        const data = await response.json();

        totalCount.textContent = data.count;

    } catch (error) {

        console.error(error);

        totalCount.textContent = 'Error';

    }
}

// Logout
logoutLink.addEventListener('click', async (event) => {

    event.preventDefault();

    try {

        const response = await fetch('/api/logout', {
            method: 'POST'
        });

        if (response.ok) {
            window.location.href = '/login.html';
        }

    } catch (error) {

        console.error(error);
        alert('Unable to log out.');

    }
});


loadRegistrations();
loadCount();
