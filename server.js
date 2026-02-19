const express = require('express');
const cors = require('cors');
const { Telegraf } = require('telegraf');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const bot = new Telegraf(process.env.BOT_TOKEN);
const ADMIN_CHAT_ID = process.env.ADMIN_CHAT_ID;

app.use(cors());
app.use(express.json());

app.post('/api/contact', async (req, res) => {
    try {
        const data = req.body;
        console.log('New application:', data);

        const message = `
📬 Новая заявка!

👤 Имя: ${data.contact.name}
📞 Телефон: ${data.contact.phone}
✉️ Email: ${data.contact.email}
💬 Комментарий: ${data.contact.comment || '—'}

📦 Товар: ${data.calculation.productName}
💰 Итого: ${Math.round(data.calculation.totalRub).toLocaleString()} ₽
📊 Себестоимость: ${Math.round(data.calculation.costPerItemRub).toLocaleString()} ₽/шт

🆔 Telegram: @${data.telegramUser?.username || 'нет'} (ID: ${data.telegramUser?.id || 'нет'})
        `;

        await bot.telegram.sendMessage(ADMIN_CHAT_ID, message);
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal error' });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));