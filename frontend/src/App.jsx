import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const BASE_URL = "http://localhost:5000/api/expenses";

  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchExpenses = async () => {
    const res = await axios.get(BASE_URL);
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async () => {
    if (!title || !amount) {
      alert("Isi dulu bro");
      return;
    }

    console.log("KIRIM DATA:", { title, amount });

    await axios.post(BASE_URL, {
      title,
      amount: Number(amount),
    });

    setTitle("");
    setAmount("");

    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${BASE_URL}/${id}`);
    fetchExpenses();
  };

  const startEdit = (expense) => {
    setEditId(expense.id);
    setTitle(expense.title);
    setAmount(expense.amount);
  };

  const updateExpense = async () => {
    await axios.put(`${BASE_URL}/${editId}`, {
      title,
      amount: Number(amount),
    });

    setEditId(null);
    setTitle("");
    setAmount("");

    fetchExpenses();
  };

  return (
    <div>
      <h1>Expense Tracker</h1>

      <input
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      {editId ? (
        <button onClick={updateExpense}>Update</button>
      ) : (
        <button onClick={addExpense}>Add</button>
      )}

      <hr />

      {expenses.map((e) => (
        <div key={e.id}>
          {e.title} - Rp{e.amount}

          <button onClick={() => startEdit(e)}>Edit</button>
          <button onClick={() => deleteExpense(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;