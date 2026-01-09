import { useState } from "react";
import styles from "../styles";

function SessionsList({ sessions, loading, onSessionClick, onRefresh }) {
  const [sortBy, setSortBy] = useState("lastSeen");

  const formatDate = (date) => new Date(date).toLocaleString();

  const getDuration = (firstSeen, lastSeen) => {
    const diff = new Date(lastSeen) - new Date(firstSeen);
    if (diff < 1000) return '<1s';
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
  };

  const sortedSessions = [...sessions].sort((a, b) => {
    if (sortBy === "lastSeen") return new Date(b.lastSeen) - new Date(a.lastSeen);
    if (sortBy === "eventCount") return b.eventCount - a.eventCount;
    return 0;
  });

  if (loading) {
    return <div style={styles.loading}>Loading sessions...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>All Sessions ({sessions.length})</h2>
        <div style={styles.actions}>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="lastSeen">Most Recent</option>
            <option value="eventCount">Most Active</option>
          </select>
          <button onClick={onRefresh} style={styles.btnRefresh}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {sessions.length === 0 ? (
        <div style={styles.empty}>
          <p>No sessions tracked yet.</p>
          <p>Add the tracking script to a webpage to start collecting data.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {sortedSessions.map((session) => (
            <div
              key={session.sessionId}
              style={styles.card}
              onClick={() => onSessionClick(session.sessionId)}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#475569';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#334155';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={styles.sessionId}>
                Session: {session.sessionId.substring(0, 24)}...
              </div>

              <div style={styles.stats}>
                <div style={styles.stat}>
                  <span style={styles.statLabel}>Events</span>
                  <span style={styles.statValue}>{session.eventCount}</span>
                </div>

                <div style={styles.stat}>
                  <span style={styles.statLabel}>Pages</span>
                  <span style={styles.statValue}>{session.pageCount}</span>
                </div>

                <div style={styles.stat}>
                  <span style={styles.statLabel}>Duration</span>
                  <span style={styles.statValue}>
                    {getDuration(session.firstSeen, session.lastSeen)}
                  </span>
                </div>
              </div>

              <div style={styles.sessionTime}>
                Started: {formatDate(session.firstSeen)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SessionsList;