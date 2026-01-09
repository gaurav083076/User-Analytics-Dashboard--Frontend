import { useEffect, useState } from "react";
import SessionsList from "./components/SessionsList";
import SessionDetails from "./components/SessionDetails";
import Heatmap from "./components/Heatmap";
import { API_BASE } from "./utils/constants";
import styles from "./styles";

export default function App() {
  const [view, setView] = useState("sessions");
  const [selectedSession, setSelectedSession] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Reset body styles
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.boxSizing = 'border-box';
    
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/sessions`);
      const data = await response.json();
      if (data.success) {
        setSessions(data.sessions);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSessionClick = (sessionId) => {
    setSelectedSession(sessionId);
    setView("session-details");
  };

  const handleBackToSessions = () => {
    setSelectedSession(null);
    setView("sessions");
    fetchSessions();
  };

  return (
    <div style={styles.app}>
      <header style={styles.appHeader}>
        <h1 style={styles.appTitle}>📊 User Analytics Dashboard</h1>

        <nav style={styles.nav}>
          <button
            style={{
              ...styles.navBtn,
              ...(view === "sessions" || view === "session-details"
                ? styles.navBtnActive
                : {}),
            }}
            onClick={() => {
              setSelectedSession(null);
              setView("sessions");
            }}
          >
            Sessions
          </button>

          <button
            style={{
              ...styles.navBtn,
              ...(view === "heatmap" ? styles.navBtnActive : {}),
            }}
            onClick={() => setView("heatmap")}
          >
            Heatmap
          </button>
        </nav>
      </header>

      <main style={styles.main}>
        {view === "sessions" && (
          <SessionsList
            sessions={sessions}
            loading={loading}
            onSessionClick={handleSessionClick}
            onRefresh={fetchSessions}
          />
        )}

        {view === "session-details" && selectedSession && (
          <SessionDetails
            sessionId={selectedSession}
            onBack={handleBackToSessions}
          />
        )}

        {view === "heatmap" && <Heatmap />}
      </main>
    </div>
  );
}