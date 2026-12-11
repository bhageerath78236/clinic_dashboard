import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api";

export default function Dashboard() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const getLocalDate = () => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const today = getLocalDate();
  const [date, setDate] = useState(today);

  const [stats, setStatus] = useState({
    totalAppointments: 0,
    completedCount: 0,
    no_show_count: 0,
    totalRevenue: 0,
  });

  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get(`/appointment/stats?date=${date}`);
        setStatus(res.data);
      } catch (error) {
        console.error("failed to load stats:", error);
      }
    };
    fetchStats();
  }, [date]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const apptRes = await api.get(
          `/appointment/showAppointments?status=Scheduled`,
        );
        setAppointments(apptRes.data.all_appointments || []);
      } catch (error) {
        console.error("failed to load stats:", error);
      }
    };
    fetchAppointments();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const nowTime = new Date().toTimeString().slice(0, 5);

  const nextAppointment = appointments.find((appt) => {
    return (appt.date == today && appt.time >= nowTime) || appt.date > today;
  });

  return (
    <div
      style={{
        paddingLeft: "24px",
        paddingRight: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h2>
            Welcome, {name} {role}
          </h2>
        </div>
        <div
          style={{
            width: "250px",
            display: "flex",
            justifyContent: "flex-end",
            gap: "25px",
          }}
        >
          {role?.toLowerCase() == "admin" && (
            <button
              onClick={() => navigate("/users")}
              style={{
                backgroundColor: "#f8fafc",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "25px",
                width: "170px",
                borderRadius: "6px",
              }}
              type="button"
            >
              {" "}
              Users
            </button>
          )}
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div style={{ border: "1px solid #ccc", marginBottom: "7px" }}></div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          alignItems: "center",
          height: "50px",
          justifyContent: "flex-end",
        }}
      >
        <div>
          <button
            onClick={() => navigate("/services")}
            style={{
              backgroundColor: "#f8fafc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "35px",
              width: "270px",
              borderRadius: "6px",
            }}
            type="button"
          >
            {" "}
            Create or Update Service
          </button>
        </div>
        <div>
          <button
            onClick={() => navigate("/appointments")}
            style={{
              backgroundColor: "#f8fafc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "35px",
              width: "270px",
              borderRadius: "6px",
            }}
            type="button"
          >
            {" "}
            Create or Update Appointment
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "7px",
        }}
      >
        <div
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            paddingLeft: "20px",
            borderRadius: "6px",
            minWidth: "235px",
          }}
        >
          <h3>Total</h3>
          <p style={{ fontSize: "25px", fontWeight: "bold" }}>
            {stats.totalAppointments}
          </p>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            paddingLeft: "20px",
            borderRadius: "6px",
            minWidth: "235px",
          }}
        >
          <h3>Revenue</h3>
          <p style={{ fontSize: "25px", fontWeight: "bold" }}>
            ${stats.totalRevenue}
          </p>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            paddingLeft: "20px",
            borderRadius: "6px",
            minWidth: "235px",
          }}
        >
          <h3>Completed</h3>
          <p style={{ fontSize: "25px", fontWeight: "bold" }}>
            {stats.completedCount}
          </p>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "16px",
            paddingLeft: "20px",
            borderRadius: "6px",
            minWidth: "235px",
          }}
        >
          <h3>No Shows</h3>
          <p style={{ fontSize: "25px", fontWeight: "bold" }}>
            {stats.no_show_count}
          </p>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "23px" }}>
        <div
          style={{
            margin: "20px 0",
            border: "1px solid #ccc",
            paddingLeft: "30px",
            paddingTop: "35px",
            borderRadius: "6px",
            width: "235px",
            height: "90px",
          }}
        >
          <label style={{ marginRight: "8px", fontWeight: "bold" }}>
            Select Date to view data <br />
          </label>
          <input
            style={{ marginTop: "6px", fontSize: "17px" }}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            width: "860px",
            marginTop: "20px",
            borderRadius: "6px",
            height: "270px",
          }}
        >
          <div style={{ paddingLeft: "24px" }}>
            <h1>Next Appointment</h1>
          </div>
          {nextAppointment ? (
            <div
              style={{
                paddingLeft: "24px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3>Patient Name : {nextAppointment.patientName}</h3>
              <h3>Time : {nextAppointment.time}</h3>
              <h3>Date : {nextAppointment.date}</h3>
              <h3>Service : {nextAppointment.service?.name}</h3>
            </div>
          ) : (
            <div style={{ paddingLeft: "24px" }}>
              <p>No upcoming appointments</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
