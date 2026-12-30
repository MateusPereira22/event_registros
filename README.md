TechConnect 2027 – Event Registration Application

1. Project Overview

TechConnect 2027 is an event registration web application developed as part of a university project.

The application allows participants to register for a technology conference focused on technology, cybersecurity and programming.

It also provides an organiser area where the event organiser can log in and manage participant registrations.

2. Features

Public Area

Event homepage with information about the conference.

Participant registration form.

Client-side and server-side input validation.

Prevention of duplicate email registrations.

Organiser Area

Secure organiser login.

Password hashing using bcrypt.

Protected dashboard.

Display of registered participants.

Total registration counter.

Organiser logout functionality.

3. Technologies Used

HTML5 – Page structure.

CSS3 – Website styling.

JavaScript – Client-side functionality.

Node.js – Server-side runtime.

Express.js – Backend framework.

SQLite – Database management.

better-sqlite3 – SQLite integration.

bcryptjs – Password hashing.

express-session – Session management.

dotenv – Environment configuration.

4. Installation and Setup

Requirements

Node.js

npm

1. Open the repository on GitHub.
2. Click Code → Download ZIP.
3. Extract the folder.
4. Open a terminal in that folder.
5. Run "npm install".
6. Configure the ".env" file.
7. Create the organiser account (node create-organiser.js)
8. Start the application (node server.js)
Open the application in your browser:

http://localhost:3000

6. Database

The application uses SQLite to store information.

Two database tables are used:

registrations: stores participant names, email addresses and registration dates.

organisers: stores organiser email addresses and hashed passwords.

Email addresses are unique within each table.

7. Security

The application implements several security measures:

    Server-side input validation.

    Client-side form validation.

    Prevention of duplicate registrations.

    Password hashing using bcryptjs.

    Session-based organiser authentication.

    Protected dashboard and registration management routes.

    Environment variables for sensitive configuration.

    Parameterised SQL queries to reduce SQL injection risks.

8. Authors

Developed as a university project by:

    Mateus Pereira - nº 30015575

    Santiago Laranjo - nº 30014721

9. Project Repository

GitHub: https://github.com/MateusPereira22/event_registros.git
