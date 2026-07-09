import React from "react";

export default function Aptitude({ loading, aptitudeTopic, onGetAptitudeTopic }) {
  return (
    <div className="tab-content">
      <div className="page-header">
        <h2 className="page-title">Aptitude Suggestion</h2>
        <p className="page-subtitle">
          Strengthen logical, quantitative, and verbal topics for corporate assessment tests.
        </p>
      </div>

      <div className="glass-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <button className="btn btn-primary" onClick={onGetAptitudeTopic} disabled={loading}>
            Suggest Aptitude Topic
          </button>
        </div>

        {aptitudeTopic ? (
          <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
              <span
                className="badge medium"
                style={{
                  background: "rgba(168, 85, 247, 0.1)",
                  color: "var(--accent-purple)",
                  borderColor: "rgba(168, 85, 247, 0.2)",
                }}
              >
                {aptitudeTopic.category}
              </span>
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#fff" }}>
              {aptitudeTopic.topic}
            </h3>

            <div
              style={{
                backgroundColor: "rgba(6, 182, 212, 0.05)",
                borderLeft: "4px solid var(--accent-cyan)",
                padding: "1.25rem",
                borderRadius: "0 8px 8px 0",
              }}
            >
              <strong
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  color: "var(--accent-cyan)",
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                }}
              >
                Preparation Tip:
              </strong>
              <p style={{ color: "var(--text-primary)", fontStyle: "italic" }}>
                "{aptitudeTopic.tip}"
              </p>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--text-secondary)" }}>
            <p>Click the button above to suggest a preparation topic and check its visual tip.</p>
          </div>
        )}
      </div>
    </div>
  );
}
