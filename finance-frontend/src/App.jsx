import { useState } from "react";
import Login from "./components/Login";
import RecordForm from "./components/RecordForm";
import RecordList from "./components/RecordList";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState("");
  const [role, setRole] = useState("");

  // 🔐 LOGIN HANDLER (token + role extract)
  const handleLogin = (tokenFromAPI) => {
    setToken(tokenFromAPI);

    // decode JWT to get role
    const payload = JSON.parse(atob(tokenFromAPI.split(".")[1]));
    setRole(payload.role);
  };

  // 🚪 LOGOUT
  const logout = () => {
    setToken("");
    setRole("");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>💰 Finance Dashboard</h1>

      {/* 🔐 LOGIN SCREEN */}
      {!token ? (
        <Login setToken={handleLogin} />
      ) : (
        <>
          <div style={{ marginBottom: 10 }}>
            <h3>Logged in as: {role}</h3>
            <button onClick={logout}>Logout</button>
          </div>

          {/* 👑 ADMIN ONLY */}
          {role === "admin" && (
            <>
              <h2>🛠 Admin Panel</h2>
              <RecordForm token={token} />
            </>
          )}

          {/* 👀 VIEW + ANALYST + ADMIN */}
          {(role === "admin" || role === "analyst" || role === "viewer") && (
            <>
              <RecordList token={token} />
            </>
          )}

          {/* 📊 DASHBOARD (ONLY ADMIN + ANALYST) */}
          {(role === "admin" || role === "analyst") && (
            <>
              <Dashboard token={token} />
            </>
          )}

          {/* 🟡 VIEWER INFO */}
          {role === "viewer" && (
            <p style={{ color: "gray" }}>
              You are a Viewer → You can only see records.
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default App;