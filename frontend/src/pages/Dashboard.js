import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const token = localStorage.getItem("token");

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setExpenses(res.data);
  };

  const addExpense = async () => {
    await axios.post("http://localhost:5000/api/expense",
      { title, amount, category, date: new Date() },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expense/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchExpenses();
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={()=>{
        localStorage.removeItem("token");
        window.location.href="/";
      }}>Logout</button>

      <h3>Total: ₹{total}</h3>

      <input placeholder="Title" onChange={(e)=>setTitle(e.target.value)} />
      <input placeholder="Amount" onChange={(e)=>setAmount(e.target.value)} />
      <input placeholder="Category" onChange={(e)=>setCategory(e.target.value)} />
      <button onClick={addExpense}>Add</button>

      {expenses.map(e => (
        <div key={e._id}>
          {e.title} - ₹{e.amount}
          <button onClick={()=>deleteExpense(e._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;