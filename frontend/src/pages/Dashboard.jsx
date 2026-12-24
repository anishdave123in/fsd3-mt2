import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getDashboardStats()
      .then((data) => { if (!cancelled) setStats(data); })
      .catch((e) => { if (!cancelled) setError(e.message); });
    return () => { cancelled = true; };
  }, []);

  const items = stats && [
    { label: "Total complaints", value: stats.total, cls: "total" },
    { label: "Pending", value: stats.pending, cls: "pending" },
    { label: "In progress", value: stats.inProgress, cls: "in-progress" },
    { label: "Resolved", value: stats.resolved, cls: "resolved" },
  ];

  return (
    <section>
      <h1>Dashboard</h1>
      <p className="muted">Where campus complaints stand right now.</p>
      {error && <div className="alert alert-error">{error}</div>}
      {!stats && !error && <p>Loading...</p>}
      {items && (
        <div className="stats">
          {items.map((i) => (
            <div key={i.label} className={`stat stat-${i.cls}`}>
              <div className="stat-value">{i.value}</div>
              <div className="stat-label">{i.label}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
