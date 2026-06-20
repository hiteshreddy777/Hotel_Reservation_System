// AdminPanel.jsx — Module 11: Admin Panel (Manage Bookings, Analytics)
import { useState } from "react";
import { getReservations, getWaitlist, adminCancel, TABLES, TIME_SLOTS } from "./store";

export default function AdminPanel() {
  const [tab, setTab]       = useState("bookings");
  const [refresh, setRefresh] = useState(0);

  const reservations = getReservations();
  const waitlist     = getWaitlist();

  // Analytics: count bookings per time slot (peak hours)
  const peakData = TIME_SLOTS.map((slot) => ({
    slot,
    count: reservations.filter((r) => r.timeSlot === slot && r.status === "Confirmed").length,
  }));

  const doCancel = (id) => { adminCancel(id); setRefresh(r => r + 1); };

  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>🛠️ Admin Panel</h2>

      {/* Tabs */}
      <div style={styles.tabs}>
        {["bookings","waitlist","analytics"].map((t) => (
          <button key={t} style={{ ...styles.tab, background: tab === t ? "#e94560" : "#2d3748" }}
            onClick={() => setTab(t)}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
        ))}
      </div>

      {/* All Reservations */}
      {tab === "bookings" && (
        <div>
          <p style={styles.count}>Total: {reservations.length} | Confirmed: {reservations.filter(r=>r.status==="Confirmed").length}</p>
          {reservations.length === 0 ? <p style={styles.empty}>No reservations yet.</p> : reservations.map((b) => (
            <div key={b.id} style={styles.card}>
              <div style={styles.row}>
                <strong>{b.id}</strong>
                <span style={{ color: b.status === "Confirmed" ? "#68d391" : "#fc8181" }}>{b.status}</span>
              </div>
              <div style={styles.meta}>{b.username} · Table {b.tableLabel} · {b.timeSlot} · {b.partySize} guests · {b.dietary}</div>
              {b.note && <div style={styles.meta}>📝 {b.note}</div>}
              {b.status === "Confirmed" &&
                <button style={styles.cancelBtn} onClick={() => doCancel(b.id)}>Cancel</button>}
            </div>
          ))}
        </div>
      )}

      {/* Waitlist */}
      {tab === "waitlist" && (
        <div>
          <p style={styles.count}>Waitlisted: {waitlist.length}</p>
          {waitlist.length === 0 ? <p style={styles.empty}>Waitlist is empty.</p> : waitlist.map((w, i) => (
            <div key={w.id} style={styles.card}>
              <div style={styles.row}><strong>#{i+1} {w.id}</strong><span style={{color:"#fbd38d"}}>Waiting</span></div>
              <div style={styles.meta}>{w.username} · {w.timeSlot} · {w.partySize} guests</div>
            </div>
          ))}
        </div>
      )}

      {/* Analytics: Peak Hours */}
      {tab === "analytics" && (
        <div>
          <h3 style={styles.sub}>📊 Peak Hours</h3>
          {peakData.map(({ slot, count }) => (
            <div key={slot} style={styles.barRow}>
              <span style={styles.barLabel}>{slot}</span>
              <div style={{ ...styles.bar, width: `${Math.max(count * 40, 10)}px` }}>{count}</div>
            </div>
          ))}
          <h3 style={styles.sub}>🪑 Table Occupancy</h3>
          {TABLES.map((t) => {
            const used = TIME_SLOTS.filter((s) =>
              reservations.some((r) => r.tableId === t.id && r.timeSlot === s && r.status === "Confirmed")
            ).length;
            return (
              <div key={t.id} style={styles.barRow}>
                <span style={styles.barLabel}>{t.label} ({t.seats}💺)</span>
                <div style={{ ...styles.bar, width: `${Math.max(used * 40, 10)}px`, background:"#276749" }}>{used}/{TIME_SLOTS.length}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrap:      { padding:"1.5rem", color:"#fff", maxWidth:"700px", margin:"0 auto" },
  title:     { fontSize:"1.5rem", marginBottom:"1rem" },
  tabs:      { display:"flex", gap:"0.5rem", marginBottom:"1.25rem" },
  tab:       { padding:"0.4rem 1.1rem", borderRadius:"20px", border:"none", color:"#fff", cursor:"pointer" },
  count:     { color:"#a0aec0", fontSize:"0.9rem", marginBottom:"0.75rem" },
  empty:     { color:"#4a5568", textAlign:"center" },
  card:      { background:"#16213e", borderRadius:"8px", padding:"0.85rem 1rem", marginBottom:"0.75rem" },
  row:       { display:"flex", justifyContent:"space-between", marginBottom:"0.3rem" },
  meta:      { color:"#a0aec0", fontSize:"0.83rem", marginBottom:"0.2rem" },
  cancelBtn: { marginTop:"0.4rem", padding:"0.3rem 0.8rem", background:"#c53030", color:"#fff",
                border:"none", borderRadius:"5px", cursor:"pointer", fontSize:"0.8rem" },
  sub:       { color:"#a0aec0", margin:"1rem 0 0.75rem" },
  barRow:    { display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.5rem" },
  barLabel:  { width:"100px", fontSize:"0.85rem", color:"#e2e8f0" },
  bar:       { background:"#e94560", height:"24px", borderRadius:"4px", display:"flex",
                alignItems:"center", paddingLeft:"6px", color:"#fff", fontSize:"0.8rem",
                minWidth:"30px", transition:"width 0.4s" },
};
