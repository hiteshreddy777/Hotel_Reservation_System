// Confirmation.jsx — Module 9: Confirmation System (Mock Email/SMS notification)

export default function Confirmation({ booking, onHome }) {
  // Mock: in production this would trigger an email/SMS API
  const sendMockNotification = () => {
    alert(`📧 Mock Email Sent!\nBooking ${booking.id} confirmed for ${booking.username}.\nTable: ${booking.tableLabel} | Time: ${booking.timeSlot}`);
  };

  const rows = [
    ["Booking ID",  booking.id],
    ["Name",        booking.username],
    ["Table",       `${booking.tableLabel} (${booking.tableId} seats area)`],
    ["Time Slot",   booking.timeSlot],
    ["Party Size",  `${booking.partySize} guests`],
    ["Dietary",     booking.dietary],
    ["Occasion",    booking.occasion],
    ["Note",        booking.note || "—"],
    ["Allergy",     booking.allergy || "—"],
    ["Status",      booking.status],
    ["Booked At",   booking.createdAt],
  ];

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.icon}>✅</div>
        <h2 style={styles.title}>Reservation Confirmed!</h2>
        <p style={styles.sub}>Your table has been successfully reserved.</p>

        {/* Booking summary — Module 9 UI */}
        <table style={styles.table}>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td style={styles.tdLabel}>{label}</td>
                <td style={styles.tdValue}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mock notification buttons */}
        <div style={styles.btnRow}>
          <button style={styles.btnMail} onClick={sendMockNotification}>
            📧 Send Email
          </button>
          <button style={styles.btnSms} onClick={() => alert(`📱 SMS sent to your phone for booking ${booking.id}`)}>
            📱 Send SMS
          </button>
        </div>

        <button style={styles.btnHome} onClick={onHome}>🏠 Back to Home</button>
      </div>
    </div>
  );
}

const styles = {
  wrap:     { display:"flex", justifyContent:"center", alignItems:"center", minHeight:"80vh", color:"#fff" },
  card:     { background:"#16213e", padding:"2rem", borderRadius:"12px", width:"420px", textAlign:"center" },
  icon:     { fontSize:"3rem", marginBottom:"0.5rem" },
  title:    { fontSize:"1.4rem", margin:"0.5rem 0" },
  sub:      { color:"#a0aec0", marginBottom:"1.25rem", fontSize:"0.9rem" },
  table:    { width:"100%", borderCollapse:"collapse", marginBottom:"1.25rem", textAlign:"left" },
  tdLabel:  { padding:"0.4rem 0.5rem", color:"#a0aec0", fontSize:"0.85rem", width:"40%",
               borderBottom:"1px solid #2d3748" },
  tdValue:  { padding:"0.4rem 0.5rem", color:"#e2e8f0", fontSize:"0.85rem",
               borderBottom:"1px solid #2d3748" },
  btnRow:   { display:"flex", gap:"0.75rem", marginBottom:"0.75rem", justifyContent:"center" },
  btnMail:  { padding:"0.5rem 1rem", background:"#2b6cb0", color:"#fff",
               border:"none", borderRadius:"6px", cursor:"pointer" },
  btnSms:   { padding:"0.5rem 1rem", background:"#276749", color:"#fff",
               border:"none", borderRadius:"6px", cursor:"pointer" },
  btnHome:  { padding:"0.6rem 1.5rem", background:"#e94560", color:"#fff",
               border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:"bold" },
};
