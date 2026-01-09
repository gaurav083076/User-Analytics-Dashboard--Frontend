const styles = {
  // App
  app: { 
    minHeight: '100vh', 
    background: '#0f172a', 
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#e2e8f0',
    boxSizing: 'border-box'
  },
  
  // Header
  appHeader: { 
    background: '#1e293b', 
    borderBottom: '1px solid #334155', 
    padding: '1rem 2rem',
  },
  appTitle: { 
    fontSize: '1.25rem', 
    color: '#f8fafc', 
    marginBottom: '1rem',
    fontWeight: '600'
  },
  nav: { 
    display: 'flex', 
    gap: '0.5rem' 
  },
  navBtn: { 
    padding: '0.5rem 1.25rem', 
    border: 'none', 
    background: 'transparent', 
    color: '#94a3b8', 
    fontSize: '0.9rem', 
    cursor: 'pointer', 
    borderRadius: '6px',
    transition: 'all 0.2s',
    fontWeight: '500'
  },
  navBtnActive: { 
    color: '#e2e8f0', 
    background: '#334155' 
  },
  
  // Main
  main: { 
    padding: '1.5rem', 
    maxWidth: '1400px', 
    width: '100%', 
    margin: '0 auto',
    boxSizing: 'border-box'
  },
  container: { 
    background: '#1e293b', 
    borderRadius: '12px', 
    padding: '1.25rem 1.5rem',
    border: '1px solid #334155',
    overflow: 'hidden',
    boxSizing: 'border-box'
  },
  
  // Header inside container
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '1rem',
    color: '#f8fafc',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  actions: { 
    display: 'flex', 
    gap: '0.75rem', 
    alignItems: 'center' 
  },
  select: { 
    padding: '0.4rem 0.75rem', 
    border: '1px solid #475569', 
    borderRadius: '6px', 
    background: '#0f172a', 
    color: '#e2e8f0',
    cursor: 'pointer',
    fontSize: '0.85rem'
  },
  btnRefresh: { 
    padding: '0.4rem 0.75rem', 
    border: '1px solid #475569', 
    borderRadius: '6px', 
    background: '#0f172a', 
    color: '#e2e8f0',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '0.85rem'
  },
  
  // States
  loading: { 
    textAlign: 'center', 
    padding: '2rem', 
    color: '#94a3b8', 
    fontSize: '0.9rem' 
  },
  empty: { 
    textAlign: 'center', 
    padding: '3rem 2rem', 
    color: '#64748b' 
  },
  
  // Grid & Cards
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
    gap: '1rem',
    width: '100%'
  },
  card: { 
    background: '#0f172a', 
    border: '1px solid #334155', 
    borderRadius: '8px', 
    padding: '1rem', 
    cursor: 'pointer', 
    transition: 'all 0.2s',
    boxSizing: 'border-box'
  },
  sessionId: { 
    fontSize: '0.75rem', 
    color: '#64748b', 
    marginBottom: '0.75rem', 
    fontFamily: 'monospace',
    padding: '0.4rem',
    background: '#1e293b',
    borderRadius: '4px',
    wordBreak: 'break-all'
  },
  stats: { 
    display: 'flex', 
    gap: '1.25rem', 
    marginBottom: '0.75rem' 
  },
  stat: { 
    display: 'flex', 
    flexDirection: 'column' 
  },
  statLabel: { 
    fontSize: '0.6rem', 
    color: '#64748b', 
    textTransform: 'uppercase', 
    letterSpacing: '0.05em',
    marginBottom: '0.15rem',
    fontWeight: '600'
  },
  statValue: { 
    fontSize: '1.25rem', 
    fontWeight: '700', 
    color: '#60a5fa'
  },
  sessionTime: { 
    fontSize: '0.75rem', 
    color: '#64748b', 
    paddingTop: '0.5rem', 
    borderTop: '1px solid #334155' 
  },
  
  // Session Details
  btnBack: { 
    padding: '0.4rem 0.75rem', 
    border: '1px solid #475569', 
    borderRadius: '6px', 
    background: '#0f172a', 
    color: '#e2e8f0',
    cursor: 'pointer', 
    marginBottom: '1rem',
    fontSize: '0.85rem'
  },
  sessionInfo: { 
    fontSize: '0.75rem', 
    color: '#64748b', 
    fontFamily: 'monospace', 
    marginBottom: '1rem',
    padding: '0.5rem',
    background: '#0f172a',
    borderRadius: '6px',
    border: '1px solid #334155',
    wordBreak: 'break-all'
  },
  
  // Timeline - COMPACT with scroll
  timeline: { 
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    maxHeight: 'calc(100vh - 320px)',
    overflowY: 'auto',
    paddingRight: '0.5rem'
  },
  timelineItem: { 
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  },
  timelineMarker: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '0.4rem',
    flexShrink: 0
  },
  eventIcon: { 
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.65rem', 
    fontWeight: '600',
    borderRadius: '4px'
  },
  eventNumber: { 
    fontSize: '0.65rem', 
    color: '#64748b', 
    fontWeight: '600',
    width: '18px'
  },
  timelineContent: { 
    flex: 1,
    background: '#0f172a', 
    border: '1px solid #334155', 
    borderRadius: '6px', 
    padding: '0.6rem 0.8rem',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem'
  },
  eventHeader: { 
    display: 'flex', 
    alignItems: 'center',
    gap: '0.75rem'
  },
  eventType: { 
    fontWeight: '600', 
    textTransform: 'uppercase', 
    fontSize: '0.6rem',
    letterSpacing: '0.03em',
    padding: '0.2rem 0.4rem',
    borderRadius: '3px'
  },
  eventTime: { 
    fontSize: '0.75rem', 
    color: '#64748b' 
  },
  eventUrl: { 
    fontSize: '0.75rem', 
    color: '#94a3b8', 
    wordBreak: 'break-all'
  },
  eventCoords: { 
    fontSize: '0.7rem', 
    color: '#64748b', 
    fontFamily: 'monospace' 
  },
  
  // Heatmap
  heatmapControls: { 
    display: 'flex', 
    gap: '1.5rem', 
    alignItems: 'center', 
    marginBottom: '0.75rem',
    flexWrap: 'wrap'
  },
  clickCount: { 
    color: '#60a5fa', 
    fontSize: '1rem',
    fontWeight: '600'
  },
  canvasContainer: { 
    border: '1px solid #334155', 
    borderRadius: '8px', 
    overflow: 'hidden', 
    background: '#0f172a',
    width: '100%',
    height: 'calc(100vh - 280px)'
  },
  canvas: { 
    display: 'block', 
    width: '100%', 
    height: '100%'
  }
};

export default styles;