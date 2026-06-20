// TableMap.jsx — Module 2: Table Map + Module 3: Time Slots + Module 4: Party Size
import { useState } from "react";
import { TABLES, TIME_SLOTS, isTableBooked } from "./store";

export default function TableMap({ onSelect }) {
  const [slot, setSlot]   = useState(TIME_SLOTS[0]);   // Module 3: selected time slot
  const [party, setParty] = useState(2);               // Module 4: party size
  const [chosen, setChosen] = useState(null);

  // Auto-suggest: filter tables with enough seats
  const suitable = TABLES.filter((t) => t.seats >= party);

  const pick = (table) => {
    if (isTableBooked(table.id, slot)) return; // Prevent double booking
    setChosen(table);
  };

  const proceed = () => {
    if (!chosen) return alert("Please select a table first");
    onSelect({ tableId: chosen.id, timeSlot: slot, partySize: party });
  };

  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>🪑 Select Your Table</h2>

      {/* Module 3: Time Slot Selection */}
      <div style={styles.row}>
        <label style={styles.label}>⏰ Time Slot:</label>
        {TIME_SLOTS.map((s) => (
          <button key={s} style={{ ...styles.chip, background: slot === s ? "#e94560" : "#2d3748" }}
            onClick={() => { setSlot(s); setChosen(null); }}>{s}</button>
        ))}
      </div>

      {/* Module 4: Party Size */}
      <div style={styles.row}>
        <label style={styles.label}>👥 Guests:</label>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <button key={n} style={{ ...styles.chip, background: party === n ? "#e94560" : "#2d3748" }}
            onClick={() => { setParty(n); setChosen(null); }}>{n}</button>
        ))}
      </div>

      {/* Module 2: Visual Table Map */}
      <h3 style={styles.sub}>Restaurant Layout</h3>
      <div style={styles.grid}>
        {TABLES.map((t) => {
          const booked   = isTableBooked(t.id, slot);
          const fits     = t.seats >= party;
          const selected = chosen?.id === t.id;
          const bg = selected ? "#e94560" : booked ? "#4a5568" : fits ? "#276749" : "#2d6a4f";
          return (
            <div key={t.id} style={{ ...styles.table, background: bg, opacity: booked ? 0.5 : 1,
                cursor: booked ? "not-allowed" : "pointer" }}
              onClick={() => pick(t)}>
              <div style={styles.tLabel}>{t.label}</div>
              <div style={styles.tSeat}>💺 {t.seats}</div>
              <div style={styles.tStatus}>{booked ? "Booked" : fits ? "✓ Free" : "Small"}</div>
            </div>
          );
        })}
      </div>

      {/* Suggestion */}
      <p style={styles.hint}>💡 {suitable.length} table(s) fit your party of {party}</p>

      <button style={styles.btn} onClick={proceed}>Continue Booking →</button>
    </div>
  );
}

const styles = {
  wrap:    { padding:"1.5rem", color:"#fff", maxWidth:"700px", margin:"0 auto" },
  title:   { fontSize:"1.5rem", marginBottom:"1rem" },
  sub:     { marginTop:"1.5rem", marginBottom:"0.75rem", color:"#a0aec0" },
  row:     { display:"flex", alignItems:"center", gap:"0.5rem", flexWrap:"wrap", marginBottom:"0.75rem" },
  label:   { color:"#a0aec0", minWidth:"90px" },
  chip:    { padding:"0.35rem 0.75rem", borderRadius:"20px", border:"none", color:"#fff", cursor:"pointer" },
  grid:    { display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"1rem" },
  table:   { borderRadius:"10px", padding:"1rem", textAlign:"center", transition:"all 0.2s" },
  tLabel:  { fontSize:"1.2rem", fontWeight:"bold" },
  tSeat:   { fontSize:"0.85rem", margin:"0.25rem 0" },
  tStatus: { fontSize:"0.75rem", color:"#e2e8f0" },
  hint:    { color:"#68d391", margin:"1rem 0", fontSize:"0.9rem" },
  btn:     { padding:"0.75rem 2rem", background:"#e94560", color:"#fff", border:"none",
              borderRadius:"8px", cursor:"pointer", fontWeight:"bold", fontSize:"1rem" },
};
