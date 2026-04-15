import { useState } from "react";
import API from "../api/api";

function RecordForm({ token }) {
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    date: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await API.post("/records", form, {
      headers: { Authorization: token }
    });
    alert("Record Added");
  };

  return (
    <div>
      <h2>Add Record</h2>
      <input name="amount" placeholder="Amount" onChange={handleChange} />
      <select name="type" onChange={handleChange}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input type="date" name="date" onChange={handleChange} />
      <input name="notes" placeholder="Notes" onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default RecordForm;