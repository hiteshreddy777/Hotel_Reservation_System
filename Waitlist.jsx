// Waitlist.jsx — Module 8: Waitlist Management
// Shows when no tables are available; auto-promotion simulated via timer

import { useEffect, useState } from "react";
import { getWaitlist } from "./store";

export default function Waitlist({ entry, onHome }) {
  const [position, setPosition] = useState(null);
  const [promoted, setPromoted] = useState(false);

  useEffect(() => {
    // Find queue position
    const list = getWaitlist();
    const idx  = list.findIndex((w) => w.id === entry.id);
    setPosition(idx + 1);

    // Simulate auto-promotion after 10 seconds (in real app: server push/polling)
    const timer = setTimeout(() => {
      setPromoted(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, [entry.id]);

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>

        {promoted ? (
          // Promoted from waitlist
          <>
            <div style={styles.icon}>🎉</div>
            <h2 style={styles.title}>You've Been Promoted!</h2>
            <p style={styles.text}>A table just opened up. Your booking is now confirmed.</p>
            <p style={styles.id}>Booking Ref: <strong>{entry.id}</strong></p>
            <button style={styles.btn} onClick={onHome}>🏠 Back to Home</button>
          </>
        ) : (
          // Waiting in queue
          <>
            <div style={styles.icon}>⏳</div>
            <h2 style={styles.title}>Added to Waitlist</h2>
            <p style={styles.text}>All tables are currently booked for <strong>{entry.timeSlot}</strong>.</p>

            <div style={styles.info}>
              <div style={styles.infoRow}><span>Waitlist ID</span><strong>{entry.id}</strong></div>
              <div style={styles.infoRow}><span>Queue Position</span><strong>#{position}</strong></div>
              <div style={styles.infoRow}><span>Time Slot</span><strong>{entry.timeSlot}</strong></div>
              <div style={styles.infoRow}><span>Party Size</span><strong>{entry.partySize}</strong></div>
            </div>

            <p style={styles.hint}>⚡ You will be auto-promoted when a slot opens up.</p>
            <div style={styles.loader}></div>

            <button style={{ ...styles.btn, background:"#4a5568" }} onClick={onHome}>
              🏠 Back to Home
            </button>
          </>
        )}

      </div>
    </div>
  );
}

const styles = {
  wrap:    { display:"flex", justifyContent:"center", alignItems:"center", minHeight:"80vh", color:"#fff" },
  card:    { background:"#16213e", padding:"2rem", borderRadius:"12px", width:"360px", textAlign:"center" },
  icon:    { fontSize:"3rem", marginBottom:"0.5rem" },
  title:   { fontSize:"1.4rem", marginBottom:"0.75rem" },
  text:    { color:"#a0aec0", marginBottom:"1rem", lineHeight:"1.5" },
  id:      { background:"#0f3460", padding:"0.5rem", borderRadius:"6px", marginBottom:"1rem", color:"#68d391" },
  info:    { background:"#0f3460", borderRadius:"8px", padding:"1rem", marginBottom:"1rem", textAlign:"left" },
  infoRow: { display:"flex", justifyContent:"space-between", padding:"0.3rem 0",
              borderBottom:"1px solid #2d3748", fontSize:"0.9rem", color:"#e2e8f0" },
  hint:    { color:"#fbd38d", fontSize:"0.85rem", marginBottom:"1rem" },
  loader:  { height:"4px", background:"linear-gradient(90deg,#e94560,#0f3460)", borderRadius:"4px",
              animation:"none", marginBottom:"1rem" },
  btn:     { padding:"0.6rem 1.5rem", background:"#e94560", color:"#fff",
              border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:"bold" },
};
