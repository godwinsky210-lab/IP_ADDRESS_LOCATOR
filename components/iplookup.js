"use client";

import { useState, useEffect } from "react";

const HISTORY_KEY = "ip_history";
const MAX_HISTORY = 10;
const PRIVATE_MSG =
  "This is a private (local) IP address. Private IPs cannot be geolocated because they are only valid within a local network. Please enter a public IPv4 or IPv6 address instead.";

function isPrivateIP(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255))
    return false;
  if (parts[0] === 10) return true;
  if (parts[0] === 127) return true;
  if (parts[0] === 169 && parts[1] === 254) return true;
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  if (parts[0] === 192 && parts[1] === 168) return true;
  return false;
}

function loadHistory() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export default function IPLookup() {
  const [ip, setIp] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);
  const [insight, setInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  async function searchIP(value) {
    const query = value || ip;
    if (!query.trim()) return;
    setError("");
    if (isPrivateIP(query)) {
      setError(PRIVATE_MSG);
      return;
    }
    setLoading(true);
    const response = await fetch(`/api/location?ip=${query}`);
    const result = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(result.error || "Failed to lookup IP address");
      setData(null);
      return;
    }
    setData(result);
    setError("");

    const entry = { ip: query, time: Date.now(), result };
    const updated = [entry, ...history.filter((h) => h.ip !== query)].slice(
      0,
      MAX_HISTORY,
    );
    setHistory(updated);
    saveHistory(updated);
  }

  async function fetchInsight() {
    if (!data?.city) return;
    setInsightLoading(true);
    setInsight("");
    try {
      const res = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(data.city)}`,
      );
      if (!res.ok) {
        setInsight("No info available for this city.");
        return;
      }
      const wiki = await res.json();
      setInsight(wiki.extract || "No info available for this city.");
    } catch {
      setInsight("Could not load insight. Try again.");
    } finally {
      setInsightLoading(false);
    }
  }

  async function copyIP() {
    if (!data?.ip) return;
    try {
      await navigator.clipboard.writeText(data.ip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  function clearHistory() {
    setHistory([]);
    saveHistory([]);
  }

  return (
    <div>
      <div className="ip-search">
        <input
          placeholder="Enter IP Number"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchIP()}
        />
        <button onClick={() => searchIP()}>
          <svg
            className="inline w-4 h-4 mr-1.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Search
        </button>
      </div>

      {loading && (
        <div className="ip-loading">
          <div className="spinner"></div>
          Locating IP address…
        </div>
      )}

      {error && <div className="ip-error">{error}</div>}

      {data && (
        <>
          <div className="ip-result-header">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>{data.ip}</span>
            <button className="copy-btn" onClick={copyIP}>
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div id="IP-Details">
            <div className="detail-box">
              <h4>🏳️ Country</h4>
              <p>
                {data.flag} {data.country}
              </p>
            </div>

            <div className="detail-box">
              <h4>📮 ZIP Code</h4>
              <p>{data.postal || "N/A"}</p>
            </div>

            <div className="detail-box">
              <h4>💱 Currency</h4>
              <p>{data.currency || "N/A"}</p>
            </div>

            <div className="detail-box">
              <h4>🌐 Continent</h4>
              <p>{data.continent || "N/A"}</p>
            </div>

            <div className="detail-box">
              <h4>🕒 Local Time</h4>
              <p>{data.localTime || "N/A"}</p>
            </div>

            <div className="detail-box">
              <h4>
                <svg
                  className="inline w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="4" y="2" width="16" height="20" rx="2" />
                  <line x1="9" y1="6" x2="15" y2="6" />
                  <circle cx="12" cy="14" r="3" />
                </svg>
                City
              </h4>
              <p>{data.city}</p>
            </div>

            <div className="detail-box">
              <h4>
                <svg
                  className="inline w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Region
              </h4>
              <p>{data.region}</p>
            </div>

            <div className="detail-box">
              <h4>
                <svg
                  className="inline w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Timezone
              </h4>
              <p>{data.timezone}</p>
            </div>

            <div className="detail-box">
              <h4>
                <svg
                  className="inline w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                  <line x1="12" y1="11" x2="12" y2="17" />
                </svg>
                Coordinates
              </h4>
              <p>{data.loc}</p>
            </div>
          </div>

          {data.loc && (
            <div className="map-container">
              <iframe
                title="IP Location Map"
                loading="lazy"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(data.loc.split(",")[1]) - 0.05},${parseFloat(data.loc.split(",")[0]) - 0.05},${parseFloat(data.loc.split(",")[1]) + 0.05},${parseFloat(data.loc.split(",")[0]) + 0.05}&layer=mapnik&marker=${data.loc.split(",")[0]},${data.loc.split(",")[1]}`}
              />
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              className="insight-btn"
              onClick={fetchInsight}
              disabled={insightLoading}
            >
              {insightLoading ? "Loading..." : "🤖 AI Insight"}
            </button>
          </div>

          {insight && (
            <div className="city-info">
              <strong>About {data.city}:</strong> {insight}
            </div>
          )}
        </>
      )}

      {history.length > 0 && (
        <div className="history-section">
          <div className="history-header">
            <h3>
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Recent Searches
            </h3>
            <button className="clear-btn" onClick={clearHistory}>
              Clear
            </button>
          </div>
          <div className="history-list">
            {history.map((entry) => (
              <div
                key={entry.time}
                className="history-item"
                onClick={() => {
                  setIp(entry.ip);
                  searchIP(entry.ip);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {entry.ip}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
