const webpush = require("web-push");

let subscribers = [];
let enabled = false;

function setupPush() {
  const { VAPID_EMAIL, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env;
  if (!VAPID_EMAIL || !VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
    console.warn("Web Push disabled: VAPID credentials are missing in .env");
    enabled = false;
    return;
  }
  webpush.setVapidDetails(VAPID_EMAIL, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
  enabled = true;
}

function isPushEnabled() {
  return enabled;
}

function addSubscriber(sub) {
  subscribers.push(sub);
}

async function sendPushNotification(title, body) {
  if (!enabled) return;
  for (const sub of subscribers) {
    try {
      await webpush.sendNotification(sub, JSON.stringify({ title, body }));
    } catch (e) {
      console.error("Push error:", e.message);
    }
  }
}

module.exports = { setupPush, isPushEnabled, addSubscriber, sendPushNotification };
