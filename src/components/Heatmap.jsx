import { useState, useEffect, useRef } from "react";
import styles from "../styles";
import { API_BASE } from "../utils/constants";

function Heatmap() {
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState("");
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    fetchPages();
  }, []);

  useEffect(() => {
    if (selectedPage) fetchHeatmapData();
  }, [selectedPage]);

  useEffect(() => {
    if (clicks.length > 0) drawHeatmap();
  }, [clicks]);

  const fetchPages = async () => {
    try {
      const response = await fetch(`${API_BASE}/pages`);
      const data = await response.json();
      if (data.success && data.pages.length > 0) {
        setPages(data.pages);
        setSelectedPage(data.pages[0]);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const fetchHeatmapData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE}/heatmap?pageUrl=${encodeURIComponent(selectedPage)}`
      );
      const data = await response.json();
      if (data.success) setClicks(data.clicks);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const drawHeatmap = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;

    for (let i = 0; i <= width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }

    for (let i = 0; i <= height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Find max coordinates for scaling
    const maxX = Math.max(...clicks.map(c => c.clickX), 1920);
    const maxY = Math.max(...clicks.map(c => c.clickY), 1080);

    // Draw clicks
    clicks.forEach((click) => {
      const x = (click.clickX / maxX) * width;
      const y = (click.clickY / maxY) * height;

      // Glow effect
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 25);
      gradient.addColorStop(0, "rgba(96, 165, 250, 0.5)");
      gradient.addColorStop(1, "rgba(96, 165, 250, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(x - 25, y - 25, 50, 50);

      // Center dot
      ctx.fillStyle = "#60a5fa";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  if (pages.length === 0 && !loading) {
    return (
      <div style={styles.container}>
        <h2 style={{ color: '#f8fafc', marginBottom: '1rem' }}>Click Heatmap</h2>
        <div style={styles.empty}>No pages tracked yet.</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={{ color: '#f8fafc', marginBottom: '1.5rem' }}>Click Heatmap</h2>

      <div style={styles.heatmapControls}>
        <select
          value={selectedPage}
          onChange={(e) => setSelectedPage(e.target.value)}
          style={styles.select}
        >
          {pages.map((page) => (
            <option key={page} value={page}>
              {page}
            </option>
          ))}
        </select>

        <div>
          Total Clicks:{" "}
          <strong style={styles.clickCount}>{clicks.length}</strong>
        </div>
        
        <button onClick={fetchHeatmapData} style={styles.btnRefresh}>
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading heatmap data...</div>
      ) : clicks.length === 0 ? (
        <div style={styles.empty}>
          No click data available for this page.
        </div>
      ) : (
        <div style={styles.canvasContainer}>
          <canvas
            ref={canvasRef}
            width={1600}
            height={900}
            style={styles.canvas}
          />
        </div>
      )}
    </div>
  );
}

export default Heatmap;