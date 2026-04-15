import { useState } from "react";
import API from "../api/api";

function Dashboard({ token }) {
  const [data, setData] = useState(null);

  const loadDashboard = async () => {
    const res = await API.get("/dashboard", {
      headers: { Authorization: token }
    });
    setData(res.data);
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={loadDashboard}>Load</button>

      {data && (
        <div>
          <p>Total Income: ₹{data.totalIncome}</p>
          <p>Total Expense: ₹{data.totalExpense}</p>
          <p>Balance: ₹{data.balance}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;