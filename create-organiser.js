
const db = require('./database/database');
const bcrypt = require('bcryptjs');
const readline = require('readline/promises');

async function createOrganiser() {

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    try {
        const email = (
            await rl.question('Organiser email: ')
        ).trim().toLowerCase();

        const password = await rl.question('Organiser password: ');

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            console.log('Invalid email.');
            return;
        }

        if (password.length < 8) {
            console.log('Password must have at least 8 characters.');
            return;
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const statement = db.prepare(`
            INSERT INTO organisers (email, password_hash)
            VALUES (?, ?)
        `);

        statement.run(email, passwordHash);

        console.log('Organiser account created successfully!');

    } catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            console.log('This organiser already exists.');
        } else {
            console.error(error);
        }
    } finally {
        rl.close();
        db.close();
    }
}

createOrganiser();
