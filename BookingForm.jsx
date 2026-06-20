// BookingForm.jsx — Module 5: Dietary Preferences + Module 6: Special Occasion + Module 7: Core Booking
import { useState } from "react";
import { DIETARY_OPTIONS, OCCASIONS, makeReservation, addToWaitlist, isTableBooked } from "./store";

export default function BookingForm({ user, selection, onConfirm, onWaitlist }) {
  const [dietary, setDietary]   = useState("None");    // Module 5
  const [occasion, setOccasion] = useState("None");    // Module 6
  const [note, setNote]         = useState("");         // Module 6: custom note
  const [allergy, setAllergy]   = useState("");         // Module 5: allergy note

  const submit = () => {
    const data = {
      username: user.username,
      ...selection,         // tableId, timeSlot, partySize from TableMap
      dietary,
      allergy,
      occasion,
      note,
    };

    // Module 7: attempt reservation; Module 8: waitlist if full
    if (isTableBooked(data.tableId, data.timeSlot)) {
      const wl = addToWaitlist(data);
      onWaitlist(wl); // redirect to waitlist screen
    } else {
      const booking = makeReservation(data); // generates booking ID
      onConfirm(booking);                    // redirect to confirmation screen
    }
  };

  return (
    <div style={styles.wrap}>
      <h2 style={styles.title}>📋 Complete Your Booking</h2>

      <div style={styles.summary}>
        <span>🪑 Table {selection.tableId}</span>
        <span>⏰ {selection.timeSlot}</span>
        <span>👥 {selection.partySize} Guests</span>
      </div>

      {/* Module 5: Dietary Preferences */}
      <h3 style={styles.sub}>🥗 Dietary Preference</h3>
      <div style={styles.row}>
        {DIETARY_OPTIONS.map((d) => (
          <button key={d} style={{ ...styles.chip, background: dietary === d ? "#38a169" : "#2d3748" }}
            onClick={() => setDietary(d)}>{d}</button>
        ))}
      </div>
      <input style={styles.input} placeholder="Allergy notes (optional)"
        value={allergy} onChange={(e) => setAllergy(e.target.value)} />

      {/* Module 6: Special Occasion */}
      <h3 style={styles.sub}>🎉 Special Occasion</h3>
      <div style={styles.row}>
        {OCCASIONS.map((o) => (
          <button key={o} style={{ ...styles.chip, background: occasion === o ? "#d69e2e" : "#2d3748" }}
            onClick={() => setOccasion(o)}>{o}</button>
        ))}
      </div>
      <input style={styles.input} placeholder="Special request (e.g., cake, decorations)"
        value={note} onChange={(e) => setNote(e.target.value)} />

      <button style={styles.btn} onClick={submit}>✅ Confirm Reservation</button>
    </div>
  );
}

const styles = {
  wrap:    { padding:"1.5rem", color:"#fff", maxWidth:"600px", margin:"0 auto" },
  title:   { fontSize:"1.5rem", marginBottom:"1rem" },
  sub:     { margin:"1rem 0 0.5rem", color:"#a0aec0" },
  summary: { display:"flex", gap:"1rem", background:"#2d3748", padding:"0.75rem 1rem",
              borderRadius:"8px", marginBottom:"1rem", flexWrap:"wrap", color:"#68d391" },
  row:     { display:"flex", gap:"0.5rem", flexWrap:"wrap", marginBottom:"0.75rem" },
  chip:    { padding:"0.4rem 0.9rem", borderRadius:"20px", border:"none", color:"#fff", cursor:"pointer" },
  input:   { width:"100%", padding:"0.6rem", borderRadius:"6px", border:"1px solid #2d3748",
              background:"#0f3460", color:"#fff", boxSizing:"border-box", marginBottom:"0.75rem" },
  btn:     { marginTop:"0.5rem", padding:"0.75rem 2rem", background:"#e94560", color:"#fff",
              border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:"bold", fontSize:"1rem" },
};
