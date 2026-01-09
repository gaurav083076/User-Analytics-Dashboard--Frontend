import { useEffect, useState } from "react";
import { API_BASE } from "../utils/constants";
import styles from "../styles";

function SessionDetails({ sessionId, onBack }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessionEvents();
  }, [sessionId]);

  const fetchSessionEvents = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/sessions/${sessionId}`);
      const data = await response.json();
      if (data.success) setEvents(data.events);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) =>
    new Date(timestamp).toLocaleTimeString();

  const getEventIcon = (eventType) => {
    const isPageView = eventType === "page_view";
    return (
      <span style={{
        ...styles.eventIcon,
        background: isPageView ? '#1e3a5f' : '#422006',
        color: isPageView ? '#60a5fa' : '#fbbf24'
      }}>
        {isPageView ? 'P' : 'C'}
      </span>
    );
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading session details...
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <button onClick={onBack} style={styles.btnBack}>
        ← Back to Sessions
      </button>

      <h2 style={{ color: '#f8fafc', marginBottom: '0.25rem', fontSize: '1.1rem' }}>Session Journey</h2>
      
      <p style={{ color: '#64748b', marginBottom: '0.75rem', fontSize: '0.8rem' }}>
        {events.length} events • {events.filter(e => e.eventType === 'page_view').length} page views • {events.filter(e => e.eventType === 'click').length} clicks
      </p>

      <div style={styles.sessionInfo}>
        ID: {sessionId}
      </div>

      <div style={styles.timeline}>
        {events.map((event, index) => (
          <div key={event._id} style={styles.timelineItem}>
            <div style={styles.timelineMarker}>
              {getEventIcon(event.eventType)}
              <span style={styles.eventNumber}>
                {index + 1}
              </span>
            </div>

            <div style={styles.timelineContent}>
              <div style={styles.eventHeader}>
                <span style={{
                  ...styles.eventType,
                  background: event.eventType === 'page_view' ? '#1e3a5f' : '#422006',
                  color: event.eventType === 'page_view' ? '#60a5fa' : '#fbbf24'
                }}>
                  {event.eventType === 'page_view' ? 'PAGE' : 'CLICK'}
                </span>
                <span style={styles.eventUrl}>
                  {event.pageUrl}
                </span>
                {event.eventType === "click" && (
                  <span style={styles.eventCoords}>
                    ({event.clickX}, {event.clickY})
                  </span>
                )}
              </div>
              <span style={styles.eventTime}>
                {formatTime(event.timestamp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SessionDetails;