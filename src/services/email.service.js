const nodemailer = require('nodemailer');
const config = require('../config/env');
const logger = require('../config/logger');

let transporter;

try {
    transporter = nodemailer.createTransport(config.email.smtp);

    if (config.env !== 'test') {
        transporter
            .verify()
            .then(() => logger.info(`Email server connected: ${config.email.smtp.host}`))
            .catch(() => logger.warn('Email server unavailable. Emails will not be sent.'));
    }
} catch (err) {
    logger.warn('Email transport not configured. Emails will not be sent.');
    // create a dummy transporter that does nothing
    transporter = {
        sendMail: async () => {
            logger.warn('Email not sent - no transport configured');
            return { messageId: 'dummy' };
        }
    };
}

const sendEmail = async (to, subject, text, html) => {
    try {
        const mailOptions = {
            from: config.email.from,
            to,
            subject,
            text,
            html
        };
        await transporter.sendMail(mailOptions);
    } catch (err) {
        logger.error('Failed to send email:', err.message);
    }
};

const sendOrderConfirmationEmail = async (to, orderData) => {
    console.log('Sending order confirmation email to:', to);

    const subject = `Order Confirmation #${orderData.orderReference}`;
    const orderTotal = orderData.total.toFixed(2);

    const items = orderData.items.map(item =>
        `<li>${item.name} (x${item.quantity}) - $${item.price}</li>`
    ).join('');

    const textContent = `Thank you for your order! Your Order Reference is ${orderData.orderReference}. Total: $${orderTotal}`;

    const htmlContent = `
    <h1>Order Confirmation</h1>
    <p>Thank you for shopping with us.</p>
    <p><strong>Order Reference:</strong> ${orderData.orderReference}</p>
    <ul>${items}</ul>
    <h3>Total: $${orderTotal}</h3>
  `;

    await sendEmail(to, subject, textContent, htmlContent);
};

module.exports = {
    transport: transporter,
    sendEmail,
    sendOrderConfirmationEmail,
};
