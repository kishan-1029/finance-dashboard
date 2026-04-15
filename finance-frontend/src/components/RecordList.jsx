import { useState } from "react";
import API from "../api/api";

function RecordList({ token }) {
  const [records, setRecords] = useState([]);

  const getRecords = async () => {
    const res = await API.get("/records", {
      headers: { Authorization: token }
    });
    setRecords(res.data);
  };

  return (
    <div>
      <h2>Records</h2>
      <button onClick={getRecords}>Load Records</button>

      <ul>
        {records.map((r) => (
          <li key={r._id}>
            ₹{r.amount} - {r.category} ({r.type})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecordList;