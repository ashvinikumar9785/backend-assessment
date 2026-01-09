const nodemailer = require('nodemailer');

async function createTestAccount() {
    try {
        const account = await nodemailer.createTestAccount();
        console.log('Ethereal Email Credentials generated:');
        console.log(`SMTP_HOST=${account.smtp.host}`);
        console.log(`SMTP_PORT=${account.smtp.port}`);
        console.log(`SMTP_USERNAME=${account.user}`);
        console.log(`SMTP_PASSWORD=${account.pass}`);
    } catch (err) {
        console.error('Failed to create test account:', err);
    }
}

createTestAccount();
