const axios = require('axios');

const sendToTelegram = async (message) => {
    try {
        if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
            throw new Error('Telegram bot token or chat ID is not set in environment variables');
        }

        const telegramApiUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        const response = await axios.post(telegramApiUrl, {
            chat_id: chatId,
            text: message,
        });

        if (response.data.ok) {
            console.log('Message sent to Telegram successfully');
        } else {
            console.error('Telegram Api responded with an error:', response.data);
            throw new Error('Telegram API error: ');
        }
    } catch (error) {
        console.error('Failed to send meessage to Telegram:', error.message);
        throw error; // Re-throw the error to be handled by the caller
    }
};

module.exports = { sendToTelegram };