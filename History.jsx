// History.jsx — Module 10: Reservation History (View, Filter, Cancel)
import { useState } from "react";
import { getReservations, cancelReservation } from "./store";

export default function History({ user }) {
  const [filter, setFilter] = useState("all");   // filter: all / upcoming / cancelled
  const [refresh, setRefresh] = useState(0);     // trigger re-render after cancel

  // Get reservations for current user only
  let bookings = getReservations().filter((r) => r.username === user.username);

  if (filter === "upcoming")  bookings = bookings.filter((r) => r.status === "Confirmed");
  if (filter === "cancelled") bookings = bookings.filter((r) => r.status === "Cancelled");

  const cancel = (id) => {
    cancelReservation(id);
    setRefresh(r => r + 1); // force re-render
  };

  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>📜 My Reservations</h2>

      {/* Filter buttons */}
      <div style={styles.filters}>
        {["all","upcoming","cancelled"].map((f) => (
          <button key={f} style={{ ...styles.chip, background: filter === f ? "#e94560" : "#2d3748" }}
            onClick={() => setFilter(f)}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

      {bookings.length === 0 ? (
        <p style={styles.empty}>No reservations found.</p>
      ) : (
        bookings.map((b) => (
          <div key={b.id} style={{ ...styles.card, borderLeft: b.status === "Confirmed" ? "4px solid #68d391" : "4px solid #fc8181" }}>
            <div style={styles.cardTop}>
              <span style={styles.bid}>{b.id}</span>
              <span style={{ ...styles.status, color: b.status === "Confirmed" ? "#68d391" : "#fc8181" }}>
                {b.status}
              </span>
            </div>
            <div style={styles.info}>
              <span>🪑 Table {b.tableLabel}</span>
              <span>⏰ {b.timeSlot}</span>
              <span>👥 {b.partySize} guests</span>
              <span>🎉 {b.occasion}</span>
            </div>
            <div style={styles.info}>
              <span>🥗 {b.dietary}</span>
              {b.note && <span>📝 {b.note}</span>}
              <span style={styles.date}>🗓 {b.createdAt}</span>
            </div>
            {b.status === "Confirmed" && (
              <button style={styles.cancelBtn} onClick={() => cancel(b.id)}>✖ Cancel</button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  wrap:      { padding:"1.5rem", color:"#fff", maxWidth:"680px", margin:"0 auto" },
  title:     { fontSize:"1.5rem", marginBottom:"1rem" },
  filters:   { display:"flex", gap:"0.5rem", marginBottom:"1.25rem" },
  chip:      { padding:"0.4rem 1rem", borderRadius:"20px", border:"none", color:"#fff", cursor:"pointer" },
  empty:     { color:"#a0aec0", textAlign:"center", marginTop:"2rem" },
  card:      { background:"#16213e", borderRadius:"8px", padding:"1rem", marginBottom:"1rem" },
  cardTop:   { display:"flex", justifyContent:"space-between", marginBottom:"0.5rem" },
  bid:       { fontWeight:"bold", color:"#e2e8f0" },
  status:    { fontSize:"0.85rem", fontWeight:"bold" },
  info:      { display:"flex", gap:"1rem", flexWrap:"wrap", fontSize:"0.85rem",
                color:"#a0aec0", marginBottom:"0.4rem" },
  date:      { fontSize:"0.8rem", color:"#4a5568" },
  cancelBtn: { marginTop:"0.5rem", padding:"0.35rem 1rem", background:"#c53030", color:"#fff",
                border:"none", borderRadius:"6px", cursor:"pointer", fontSize:"0.85rem" },
};
