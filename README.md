# 🏨 Hotel Restaurant Reservation System

## Tech Stack
- React (Vite)
- No external libraries — pure React + inline styles

---

## 📁 File Structure

```
src/
├── App.jsx          ← Main router + navigation (connects all modules)
├── Auth.jsx         ← Module 1: Login / Register
├── TableMap.jsx     ← Module 2: Table Map | Module 3: Time Slots | Module 4: Party Size
├── BookingForm.jsx  ← Module 5: Dietary | Module 6: Occasion | Module 7: Core Booking
├── Waitlist.jsx     ← Module 8: Waitlist Management
├── Confirmation.jsx ← Module 9: Confirmation (mock Email/SMS)
├── History.jsx      ← Module 10: Reservation History
├── AdminPanel.jsx   ← Module 11: Admin Panel + Analytics
└── store.js         ← Shared in-memory data store (replaces DB)
```

---

## 🚀 Setup

```bash
npm create vite@latest hotel-restaurant -- --template react
cd hotel-restaurant

# Replace src/App.jsx and add all other files to src/
# Then:
npm install
npm run dev
```

---

## 🔐 Demo Login Credentials

| Username | Password  | Role  |
|----------|-----------|-------|
| admin    | admin123  | Admin |
| user1    | pass1     | User  |

---

## 📌 Module Map

| File             | Modules Covered              |
|------------------|------------------------------|
| store.js         | 7 (Core booking logic/data)  |
| Auth.jsx         | 1 (Authentication)           |
| TableMap.jsx     | 2, 3, 4                      |
| BookingForm.jsx  | 5, 6, 7, 8 (trigger)         |
| Waitlist.jsx     | 8                            |
| Confirmation.jsx | 9                            |
| History.jsx      | 10                           |
| AdminPanel.jsx   | 11                           |

---

## 🔗 Module 12: API Testing (Postman)

Since this is a frontend-only demo, the store.js functions simulate the backend.
In a real app, replace store.js calls with:

```js
// Create reservation
POST /api/reservations  { tableId, timeSlot, partySize, dietary, occasion }

// Get all bookings
GET  /api/reservations

// Cancel booking
PATCH /api/reservations/:id  { status: "Cancelled" }

// Delete booking
DELETE /api/reservations/:id
```
