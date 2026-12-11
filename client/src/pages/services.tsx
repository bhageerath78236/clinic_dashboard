import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"" | "create" | "update">("");
  const [id, setId] = useState("");
  const [isActive, setActive] = useState<true | false>(true);

  const fetchServices = async () => {
    try {
      const res = await api.get("/services/getAll");
      setServices(res.data.all_services || []);
    } catch (error) {
      console.error("Failed to load services: ", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const payload = {
      name,
      cost: Number(cost),
      duration: Number(duration),
      isActive,
    };

    try {
      if (mode == "create") {
        await api.post("/services/newService", payload);
      } else {
        await api.patch(`/services/updatingService/${id}`, payload);
      }
      setMode("");
      await fetchServices();
    } catch (error: any) {
      setError(error.response?.data?.message || "failed to save service");
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Clinic Services</h2>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
      <div>
        <button
          onClick={() => {
            setMode("create");
            setId("");
            setName("");
            setCost("");
            setDuration("");
            setError("");
            setActive(true);
          }}
        >
          + Create Service
        </button>
      </div>
      {mode != "" && (
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            border: "1px solid #ccc",
            padding: "16px",
            borderRadius: "6px",
            margin: "16px 0",
          }}
        >
          <h3>{mode == "create" ? "New Service" : "Edit Service"}</h3>
          {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

          <input
            type="text"
            placeholder="Service Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Cost"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />

          <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setActive(e.target.checked)}
            />
            Active Service
          </label>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit">
              {mode == "create" ? "Create service" : "Update service"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("");
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <p>Loaded {services.length} services</p>
      {services.length === 0 && <p>No services found</p>}
      <div style={{ border: "1px solid #ccc" }}>
        {services.length != 0 &&
          services.map((service) => {
            return (
              <div
                key={service._id}
                style={{
                  justifyContent: "space-between",
                  display: "flex",
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-start",
                    gap: "30px",
                  }}
                >
                  <p>{service.name}</p> <p>${service.cost}</p>{" "}
                  <p>{service.duration} mins</p>{" "}
                  <p>{service.isActive ? "Active" : "Not Active"}</p>{" "}
                </div>
                <div>
                  <button
                    onClick={() => {
                      setMode("update");
                      setId(service._id);
                      setName(service.name);
                      setDuration(String(service.duration));
                      setCost(String(service.cost));
                      setError("");
                      setActive(service.isActive);
                    }}
                    type="button"
                  >
                    Edit
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
