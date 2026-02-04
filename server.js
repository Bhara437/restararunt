const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

let orders = [];
let contacts = [];

// -------------------- ORDER ROUTES --------------------
app.post("/order", (req, res) => {
  const { name, email, cart, paymentMethod } = req.body;

  if (!name || !email || !cart || cart.length === 0) {
    return res.status(400).json({ message: "Invalid order data" });
  }

  const newOrder = {
    id: orders.length + 1,
    name,
    email,
    cart,
    paymentMethod,
    date: new Date()
  };

  orders.push(newOrder);
  console.log("Order received:", newOrder);

  res.json({ message: "Order placed successfully!", orderId: newOrder.id });
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.delete("/orders/:id", (req, res) => {
  const orderId = parseInt(req.params.id);
  const index = orders.findIndex(o => o.id === orderId);
  if (index === -1) return res.status(404).json({ message: "Order not found" });
  const deletedOrder = orders.splice(index, 1);
  res.json({ message: `Order ${orderId} deleted successfully`, deletedOrder });
});

// -------------------- CONTACT ROUTES --------------------
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "Invalid contact data" });
  }

  const newContact = {
    id: contacts.length + 1,
    name,
    email,
    message,
    date: new Date()
  };

  contacts.push(newContact);
  console.log("New Contact Message:", newContact);

  res.json({ message: "Message sent successfully! Our managers will reach out soon." });
});

app.get("/contacts", (req, res) => {
  res.json(contacts);
});

app.delete("/contacts/:id", (req, res) => {
  const contactId = parseInt(req.params.id);
  const index = contacts.findIndex(c => c.id === contactId);
  if (index === -1) return res.status(404).json({ message: "Contact not found" });
  const deletedContact = contacts.splice(index, 1);
  res.json({ message: `Contact ${contactId} deleted successfully`, deletedContact });
});

// -------------------- SERVER START --------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});