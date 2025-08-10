const fetch = require("node-fetch");

function getChatIds() {
  const raw = process.env.TELEGRAM_CHAT_IDS || "";
  return raw.split(",").map(s => s.trim()).filter(Boolean);
}

async function sendTelegramMessage(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return;
  const chatIds = getChatIds();
  for (const chatId of chatIds) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text })
      });
    } catch (e) {
      console.error("Telegram send error:", e.message);
    }
  }
}

module.exports = { sendTelegramMessage };
