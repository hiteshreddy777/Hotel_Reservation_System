// store.js — Shared Data & State (Module 7: Core Booking Logic)

export const TABLES = [
  { id: 1, seats: 2, label: "T1" }, { id: 2, seats: 2, label: "T2" },
  { id: 3, seats: 4, label: "T3" }, { id: 4, seats: 4, label: "T4" },
  { id: 5, seats: 6, label: "T5" }, { id: 6, seats: 6, label: "T6" },
];

export const TIME_SLOTS = ["6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"];

export const DIETARY_OPTIONS = ["None", "Vegetarian", "Vegan", "Gluten-Free"];

export const OCCASIONS = ["None", "Birthday", "Anniversary", "Business Dinner"];

// In-memory store (replaces database for demo)
let reservations = [];
let waitlist = [];
let nextId = 1000;

export function getReservations() { return [...reservations]; }
export function getWaitlist() { return [...waitlist]; }

// Check if a table is booked for a time slot
export function isTableBooked(tableId, timeSlot) {
  return reservations.some(
    (r) => r.tableId === tableId && r.timeSlot === timeSlot && r.status !== "Cancelled"
  );
}

// Core booking function — Module 7
export function makeReservation(data) {
  const table = TABLES.find((t) => t.id === data.tableId);
  if (!table || isTableBooked(data.tableId, data.timeSlot)) return null;

  const booking = {
    id: `BK${nextId++}`,
    ...data,
    tableLabel: table.label,
    status: "Confirmed",
    createdAt: new Date().toLocaleString(),
  };
  reservations.push(booking);
  return booking;
}

// Waitlist — Module 8
export function addToWaitlist(data) {
  const entry = { id: `WL${nextId++}`, ...data, joinedAt: new Date().toLocaleString() };
  waitlist.push(entry);
  return entry;
}

// Cancel reservation
export function cancelReservation(id) {
  const res = reservations.find((r) => r.id === id);
  if (res) res.status = "Cancelled";
}

// Admin: cancel any booking
export function adminCancel(id) { cancelReservation(id); }
