const isLocalhost = window.location.hostname === "localhost";

export const API_BASE = isLocalhost
  ? "http://localhost:5000/api/events"
  : "/api/events";