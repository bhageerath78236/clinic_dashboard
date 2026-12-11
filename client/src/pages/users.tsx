import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Users() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [role, setRole] = useState<"" | "admin" | "receptionist">("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [mode, setMode] = useState<"" | "create" | "edit">("");

  const fetchUsers = async () => {
    try {
      const res = await api.get("/auth/users");
      setUsers(res.data.all_users || []);
    } catch (err) {
      console.error("error while fecthing", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div style={{ paddingLeft: "24px", paddingRight: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Staff</h1>
        <button
          type="button"
          style={{
            height: "20px",
            marginTop: "30px",
            backgroundColor: "#f8fafc",
          }}
          onClick={() => {
            navigate("/dashboard");
          }}
        >
          Back to Dashboard{" "}
        </button>
      </div>
      {error && (
        <div style={{ border: "1px solid #ccc", color: "red" }}>
          <h3>{error}</h3>
        </div>
      )}
      <div>
        <button
          type="button"
          style={{
            height: "20px",
            marginTop: "30px",
            backgroundColor: "#f8fafc",
          }}
          onClick={() => {
            setMode("create");
            setName("");
            setError("");
            setPassword("");
            setPhone("");
            setRole("");
          }}
        >
          Add User
        </button>
      </div>
      {mode != "" && (
        <div
          style={{
            gap: "20px",
            marginTop: "20px",
            border: "1px solid #ccc",
            height: "auto",
            padding: "20px",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <h3>{mode == "create" ? "Add User" : "Edit User"}</h3>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ borderRadius: "3px", width: "auto" }}
            />

            <select
              name=""
              id=""
              value={role}
              onChange={(e) => {
                (e.target.value === "admin" ||
                  e.target.value === "receptionist") &&
                  setRole(e.target.value);
              }}
              style={{ height: "20px" }}
            >
              <option value="admin">Admin</option>
              <option value="receptionist">Receptionist</option>
            </select>
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ borderRadius: "3px" }}
            />
            <input
              type="text"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ borderRadius: "3px" }}
            />
            <div>
              <button
                type="submit"
                style={{ width: "150px", backgroundColor: "#f8fafc" }}
              >
                {mode == "create" ? "Create User" : "Update User"}
              </button>
              <button
                type="button"
                style={{ marginLeft: "20px", backgroundColor: "#f8fafc" }}
                onClick={() => {
                  setMode("");
                  setName("");
                  setRole("");
                  setPhone("");
                  setPassword("");
                  setError("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
