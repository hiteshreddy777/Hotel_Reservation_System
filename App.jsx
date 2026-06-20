// App.jsx — Main Router + Navigation Shell
// Connects all modules together (no external router needed)
import { useState } from "react";
import Auth         from "./Auth";
import TableMap     from "./TableMap";
import BookingForm  from "./BookingForm";
import Confirmation from "./Confirmation";
import Waitlist     from "./Waitlist";
import History      from "./History";
import AdminPanel   from "./AdminPanel";

export default function App() {
  // Session state — replaces JWT for demo
  const [user,      setUser]      = useState(() => {
    const s = localStorage.getItem("session");
    return s ? JSON.parse(s) : null;
  });

  // Screen/page state (our simple router)
  const [screen,    setScreen]    = useState("home");   // home|map|form|confirm|waitlist|history|admin
  const [selection, setSelection] = useState(null);     // from TableMap
  const [booking,   setBooking]   = useState(null);     // confirmed booking
  const [wlEntry,   setWlEntry]   = useState(null);     // waitlist entry

  const logout = () => { localStorage.removeItem("session"); setUser(null); setScreen("home"); };

  if (!user) return <Auth onLogin={(u) => { setUser(u); setScreen("home"); }} />;

  const nav = (s) => setScreen(s);

  return (
    <div style={styles.app}>
      {/* Top Navigation Bar */}
      <nav style={styles.nav}>
        <span style={styles.logo}>🍽️ Hotel Restaurant</span>
        <div style={styles.navLinks}>
          <button style={styles.navBtn} onClick={() => nav("home")}>Home</button>
          <button style={styles.navBtn} onClick={() => nav("map")}>Reserve</button>
          <button style={styles.navBtn} onClick={() => nav("history")}>My Bookings</button>
          {user.role === "admin" &&
            <button style={{ ...styles.navBtn, color:"#fbd38d" }} onClick={() => nav("admin")}>Admin</button>}
          <button style={{ ...styles.navBtn, color:"#fc8181" }} onClick={logout}>Logout</button>
        </div>
        <span style={styles.userBadge}>{user.role === "admin" ? "👑" : "👤"} {user.username}</span>
      </nav>

      {/* Screen Routing */}
      <main style={styles.main}>

        {screen === "home" && (
          <div style={styles.hero}>
            <h1 style={styles.heroTitle}>Welcome, {user.username}! 👋</h1>
            <p style={styles.heroSub}>Fine dining, seamlessly booked.</p>
            <button style={styles.heroBtn} onClick={() => nav("map")}>🪑 Make a Reservation</button>
            <button style={{ ...styles.heroBtn, background:"#2d3748", marginLeft:"0.75rem" }}
              onClick={() => nav("history")}>📜 View My Bookings</button>
          </div>
        )}

        {/* Module 2, 3, 4 */}
        {screen === "map" && (
          <TableMap onSelect={(sel) => { setSelection(sel); nav("form"); }} />
        )}

        {/* Module 5, 6, 7, 8 */}
        {screen === "form" && selection && (
          <BookingForm
            user={user}
            selection={selection}
            onConfirm={(b) => { setBooking(b);  nav("confirm");  }}
            onWaitlist={(w) => { setWlEntry(w); nav("waitlist"); }}
          />
        )}

        {/* Module 9 */}
        {screen === "confirm" && booking && (
          <Confirmation booking={booking} onHome={() => nav("home")} />
        )}

        {/* Module 8 */}
        {screen === "waitlist" && wlEntry && (
          <Waitlist entry={wlEntry} onHome={() => nav("home")} />
        )}

        {/* Module 10 */}
        {screen === "history" && <History user={user} />}

        {/* Module 11 — Admin only */}
        {screen === "admin" && user.role === "admin" && <AdminPanel />}

      </main>
    </div>
  );
}

const styles = {
  app:       { minHeight:"100vh", background:"#1a1a2e", fontFamily:"'Segoe UI', sans-serif" },
  nav:       { display:"flex", alignItems:"center", justifyContent:"space-between",
                background:"#16213e", padding:"0.75rem 2rem", borderBottom:"1px solid #2d3748" },
  logo:      { color:"#e94560", fontWeight:"bold", fontSize:"1.1rem" },
  navLinks:  { display:"flex", gap:"0.25rem" },
  navBtn:    { background:"none", border:"none", color:"#a0aec0", cursor:"pointer",
                padding:"0.4rem 0.75rem", borderRadius:"6px", fontSize:"0.9rem" },
  userBadge: { color:"#68d391", fontSize:"0.85rem" },
  main:      { padding:"2rem" },
  hero:      { textAlign:"center", paddingTop:"4rem", color:"#fff" },
  heroTitle: { fontSize:"2.2rem", marginBottom:"0.5rem" },
  heroSub:   { color:"#a0aec0", fontSize:"1.1rem", marginBottom:"2rem" },
  heroBtn:   { padding:"0.75rem 2rem", background:"#e94560", color:"#fff",
                border:"none", borderRadius:"8px", cursor:"pointer", fontSize:"1rem", fontWeight:"bold" },
};
