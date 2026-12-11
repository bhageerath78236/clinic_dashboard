import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Appointments() {
  const navigate = useNavigate();

  const fetchToday = () => {
    const d = new Date();
    const date = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${date}`;
  };

  const nowTime = new Date().toTimeString().split(" ")[0];
  const today = fetchToday();

  const [patientName, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState(today);
  const [time, setTime] = useState(nowTime);
  const [status, setStatus] = useState<
    "" | "Scheduled" | "Completed" | "No-Show" | "Cancelled"
  >("");
  const [paid, setPaid] = useState("");
  const [reminderSent, setReminder] = useState("");
  const [discount, setDiscount] = useState("");
  const [error, setError] = useState("");
  const [appointments, setAppoint] = useState<any[]>([]);
  const [mode, setMode] = useState<"" | "create" | "edit">("");
  const [id, setId] = useState("");
  const [all_services, setAllServices] = useState<any[]>([]);

  const fetchApppointments = async () => {
    try {
      const res = await api.get(`/appointment/showAppointments?date=${date}`);
      setAppoint(res.data.all_appointments || []);
    } catch (err) {
      console.error("failed to fetch appointments", err);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await api.get("/services/getAll");
      setAllServices(res.data.all_services || []);
    } catch (err) {
      console.error("failed to fetch services", err);
    }
  };

  useEffect(() => {
    fetchApppointments();
    fetchServices();
  }, []);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const payload = {
      patientName,
      phone,
      service,
      paid: Number(paid),
      discount: Number(discount),
      status,
      date,
      time,
    };

    try {
      if (mode == "create") {
        await api.post("/appointment/createAppointment", payload);
      } else {
        await api.patch(`/appointment/updateAppointment/${id}`, payload);
      }
    } catch (error: any) {
      setError(error.message || "failed to save changes");
    }
    setMode("");
    await fetchApppointments();
  };

  return (
    <div style={{ paddingLeft: "24px", paddingRight: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Appointments</h1>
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
            setName("");
            setMode("create");
            setId("");
            setDate(today);
            setDiscount("");
            setError("");
            setPaid("");
            setPhone("");
          }}
        >
          Create Appointments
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
            <h3>
              {mode == "create" ? "Create Appointment" : "Edit Appointment"}
            </h3>
            <input
              type="text"
              placeholder="Name"
              value={patientName}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <select
              name=""
              id=""
              value={service}
              onChange={(e) => {
                setService(e.target.value);
              }}
              required
            >
              <option value="" disabled>
                Select Service
              </option>
              {all_services.map((service) => {
                return <option value={service._id}>{service.name}</option>;
              })}
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
            <select
              name=""
              id=""
              value={status}
              onChange={(e) => {
                (e.target.value == "Scheduled" ||
                  e.target.value == "Completed" ||
                  e.target.value == "No-Show" ||
                  e.target.value == "Cancelled") &&
                  setStatus(e.target.value);
              }}
              required
            >
              <option value="" disabled>
                Select Status
              </option>
              <option value="Scheduled">Scheduled</option>
              <option value="Completed">Completed</option>
              <option value="No-Show">No-Show</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <input
              type="text"
              placeholder="Paid Amount"
              value={paid}
              required
              onChange={(e) => setPaid(e.target.value)}
            />
            <input
              type="text"
              placeholder="Discount Amount"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              required
            />
            <div>
              <button type="submit">
                {mode == "create" ? "Create Appointment" : "Edit Appointment"}
              </button>
              <button type="button" style={{ marginLeft: "20px" }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      <div style={{ border: "1px solid #ccc", marginTop: "30px" }}>
        {appointments.length == 0 && <h3>No Appointments for Today</h3>}
        {appointments.length != 0 && (
          <div>
            <div>
              <p>Name</p>
            </div>
            <div style={{ border: "1px solid #ccc" }}></div>
            <div>
              {appointments.map((appoint) => {
                return (
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "flex-start",
                        gap: "50px",
                      }}
                    >
                      <p>{appoint.patientName}</p> <p>{appoint.phone}</p>
                      <p>{appoint.service.name}</p>
                      <p>{appoint.date}</p>
                      <p>{appoint.time}</p>
                      <p>{appoint.status}</p>
                      <p>{appoint.paid}</p>
                      <p>{appoint.reminderSent}</p>
                      <p>{appoint.discount}</p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setMode("edit");
                          setName(appoint.patientName);
                          //fix service
                          setId(appoint.service._id);
                          setDate(appoint.date);
                          setDiscount(appoint.discount);
                          setError("");
                          setPaid(appoint.paid);
                          setPhone(appoint.phone);
                          setTime(appoint.time);
                          setStatus(appoint.status);
                        }}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
