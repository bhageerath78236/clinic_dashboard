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
  const [id, setId] = useState("");
  const prev_name = localStorage.getItem("name");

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

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const payload = {
      name,
      phone,
      role,
      password: password ? password : "",
    };

    try {
      if (localStorage.getItem("role") != "admin") {
        throw new Error("Please contact Admin");
      }
      if (mode == "create") {
        await api.post("/auth/register", payload);
      } else {
        await api.patch(`/auth/users/${id}`, payload);
      }

      if (localStorage.getItem("name") == prev_name) {
        localStorage.setItem("name", name);
        localStorage.setItem("role", role);
      }

      if (localStorage.getItem("role") != "admin") {
        navigate("/dashboard");
      }

      setMode("");
      await fetchUsers();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "failed to save changes",
      );
      navigate("/dashboard");
    }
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
              required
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
              required
            >
              <option value="" disabled>
                Select Role
              </option>
              <option value="admin">Admin</option>
              <option value="receptionist">Receptionist</option>
            </select>
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ borderRadius: "3px" }}
              required
            />
            {mode == "create" ? (
              <input
                type="text"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ borderRadius: "3px" }}
                required
              />
            ) : (
              <input
                type="text"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ borderRadius: "3px" }}
              />
            )}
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

      <div style={{ border: "1px solid #ccc", marginTop: "20px" }}>
        {users.length == 0 && <h2>No Users</h2>}
        {users.length != 0 && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "85px",
                paddingLeft: "20px",
                fontWeight: "bold",
              }}
            >
              <p style={{ width: "150px" }}>Name</p>{" "}
              <p style={{ width: "150px" }}>Role</p>{" "}
              <p style={{ width: "150px" }}>Phone</p>
            </div>
            <div style={{ border: "1px solid #ccc" }}></div>

            {users.map((user) => {
              return (
                <div
                  key={user._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingRight: "20px",
                    paddingLeft: "20px",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-start",
                      gap: "85px",
                    }}
                  >
                    <p style={{ width: "150px" }}>{user.name}</p>{" "}
                    <p style={{ width: "150px" }}>{user.role}</p>{" "}
                    <p style={{ width: "150px" }}>{user.phone}</p>
                  </div>
                  <button
                    type="button"
                    style={{ backgroundColor: "#f8fafc" }}
                    onClick={() => {
                      setMode("edit");
                      setName(user.name);
                      setRole(user.role);
                      setPhone(user.phone);
                      setError("");
                      setPassword("");
                      setId(user._id);
                    }}
                  >
                    Edit
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
