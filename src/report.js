const fs = require("fs").promises;
const path = require("path");

const ORDERS_PATH = path.join(__dirname, "..", "data", "orders.json");

async function getOrders() {
  try {
    const raw = await fs.readFile(ORDERS_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function saveOrder(order) {
  const orders = await getOrders();
  orders.push(order);
  await fs.writeFile(ORDERS_PATH, JSON.stringify(orders, null, 2), "utf8");
}

function toCSV(rows) {
  const header = ["Дата", "Номер", "Имя", "Email", "Сумма", "Валюта"];
  const lines = rows.map(o =>
    [o.date, o.number, o.name, o.email, o.total, o.currency]
      .map(v => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

module.exports = { getOrders, saveOrder, toCSV };
