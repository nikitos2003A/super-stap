self.addEventListener("push", (event) => {
  try {
    const data = event.data.json();
    const title = data.title || "Уведомление";
    const body = data.body || "";
    event.waitUntil(self.registration.showNotification(title, {
      body,
      icon: "/favicon.ico"
    }));
  } catch {
    const text = event.data && event.data.text ? event.data.text() : "Новое уведомление";
    event.waitUntil(self.registration.showNotification("Уведомление", { body: text }));
  }
});
