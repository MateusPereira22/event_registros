const express = require('express');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcryptjs');
require('dotenv').config();

if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is missing from .env');
}

const db = require('./database/database');

const app = express();
const PORT = process.env.PORT || 3000;



app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}));


app.use(express.static(path.join(__dirname, 'public')));


function requireAuth(req, res, next) {
    if (!req.session.organiserId) {
        return res.status(401).json({
            error: 'Please log in first.'
        });
    }

    next();
}


app.post('/api/registrations', (req, res) => {

    const { name, email } = req.body;

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        !name.trim() ||
        !email.trim()
    ) {
        return res.status(400).json({
            error: 'Valid name and email are required.'
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
        return res.status(400).json({
            error: 'Invalid email address.'
        });
    }

    try {
        const statement = db.prepare(`
            INSERT INTO registrations (name, email)
            VALUES (?, ?)
        `);

        const result = statement.run(cleanName, cleanEmail);

        res.status(201).json({
            message: 'Registration successful!',
            registrationId: result.lastInsertRowid
        });

    } catch (error) {

        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({
                error: 'This email is already registered.'
            });
        }

        console.error(error);

        res.status(500).json({
            error: 'Something went wrong.'
        });
    }
});



app.post('/api/login', async (req, res) => {

    const { email, password } = req.body;

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            error: 'Email and password are required.'
        });
    }

    try {
        const cleanEmail = email.trim().toLowerCase();

        const organiser = db.prepare(`
            SELECT * FROM organisers
            WHERE email = ?
        `).get(cleanEmail);

        if (!organiser) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            organiser.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        req.session.regenerate((error) => {

            if (error) {
                return res.status(500).json({
                    error: 'Unable to create session.'
                });
            }

            req.session.organiserId = organiser.id;

            req.session.save((error) => {
                if (error) {
                    return res.status(500).json({
                        error: 'Unable to save session.'
                    });
                }

                res.json({
                    message: 'Login successful!'
                });
            });
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Login failed.'
        });
    }
});



app.post('/api/logout', requireAuth, (req, res) => {

    req.session.destroy((error) => {

        if (error) {
            return res.status(500).json({
                error: 'Unable to log out.'
            });
        }

        res.clearCookie('connect.sid');

        res.json({
            message: 'Logout successful!'
        });
    });
});


app.get('/dashboard', (req, res) => {

    if (!req.session.organiserId) {
        return res.redirect('/login.html');
    }

    res.sendFile(
        path.join(__dirname, 'private', 'dashboard.html')
    );
});


app.get('/api/registrations', requireAuth, (req, res) => {

    const registrations = db.prepare(`
        SELECT id, name, email, registration_date
        FROM registrations
        ORDER BY registration_date DESC
    `).all();

    res.json(registrations);
});


app.get('/api/registrations/count', requireAuth, (req, res) => {

    const result = db.prepare(`
        SELECT COUNT(*) AS total
        FROM registrations
    `).get();

    res.json({
        count: result.total
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
