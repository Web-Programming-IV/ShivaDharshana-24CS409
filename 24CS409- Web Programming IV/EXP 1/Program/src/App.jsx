import { useEffect, useState } from "react";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setError("Backend server is not running on port 5000."));
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#F8FAFC",
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          width: "100%",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderRadius: "14px",
          padding: "36px",
        }}
      >
        <p
          style={{
            display: "inline-block",
            backgroundColor: "#DCFCE7",
            color: "#16A34A",
            padding: "6px 12px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          MERN PROJECT SETUP
        </p>
        <h1 style={{ color: "#172554", fontSize: "28px", marginBottom: "10px" }}>
          Personal Expense Management
        </h1>
        <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.6, marginBottom: "20px" }}>
          React + Vite frontend configured with Express.js and MongoDB connectivity via Mongoose.
        </p>

        {health && (
          <div
            style={{
              backgroundColor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              padding: "14px",
              fontSize: "13px",
              color: "#334155",
            }}
          >
            <strong>Server:</strong> {health.server} | <strong>Database:</strong>{" "}
            {health.database}
          </div>
        )}

        {error && (
          <div
            style={{
              backgroundColor: "#FEE2E2",
              border: "1px solid #FECACA",
              borderRadius: "8px",
              padding: "14px",
              fontSize: "13px",
              color: "#DC2626",
            }}
          >
            {error}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
