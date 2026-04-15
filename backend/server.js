const express = require("express");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

let expenses = [];

/*
  CREATE
*/
app.post("/api/expenses", (req, res) => {
  console.log("🟢 CREATE REQUEST:", req.body);

  const newExpense = {
    id: Date.now(),
    title: req.body.title,
    amount: req.body.amount,
  };

  expenses.push(newExpense);

  console.log("✅ DATA DITAMBAH:", newExpense);
  console.log("📦 DATA SEKARANG:", expenses);

  res.json(newExpense);
});

/*
  READ
*/
app.get("/api/expenses", (req, res) => {
  console.log("📥 FETCH DATA");
  res.json(expenses);
});

/*
  DELETE
*/
app.delete("/api/expenses/:id", (req, res) => {
  const id = Number(req.params.id);

  console.log("🔴 DELETE REQUEST ID:", id);

  const before = expenses.length;

  expenses = expenses.filter((e) => e.id !== id);

  const after = expenses.length;

  if (before === after) {
    console.log("❌ DATA TIDAK DITEMUKAN");
  } else {
    console.log("✅ DATA BERHASIL DIHAPUS");
  }

  console.log("📦 DATA SEKARANG:", expenses);

  res.json({ message: "Deleted" });
});

/*
  UPDATE
*/
app.put("/api/expenses/:id", (req, res) => {
  const id = Number(req.params.id);

  console.log("🟡 UPDATE REQUEST ID:", id);
  console.log("📥 DATA LAMA:", expenses.find(e => e.id === id));
  console.log("✏️ DATA BARU:", req.body);

  expenses = expenses.map((e) => {
    if (e.id === id) {
      return { ...e, ...req.body };
    }
    return e;
  });

  console.log("📦 DATA SEKARANG:", expenses);

  res.json({ message: "Updated" });
});

/*
  TEST
*/
app.get("/", (req, res) => {
  res.json({ message: "backend is running 🚀" });
});

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});