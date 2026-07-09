import React from "react";

export default function ProgressTracker({
  loading,
  solvedProblems,
  progressSummary,
  expandedProblemId,
  onToggleExpand,
  onDeleteProblem,
}) {
  return (
    <div className="tab-content">
      <div className="page-header">
        <h2 className="page-title">Your Progress Tracker</h2>
        <p className="page-subtitle">
          Monitor your statistics and look through all logged solutions and mastery ratings.
        </p>
      </div>

      {/* Metrics Breakdown Grid */}
      <div className="grid-3">
        <div className="glass-card metric-card">
          <span className="metric-title">Total Solved</span>
          <span className="metric-value">{solvedProblems.length}</span>
        </div>
        <div className="glass-card metric-card" style={{ borderLeftColor: "var(--color-success)" }}>
          <span className="metric-title">Mastered (🟢)</span>
          <span className="metric-value">
            {solvedProblems.filter((p) => p.status === "Mastered").length}
          </span>
        </div>
        <div className="glass-card metric-card" style={{ borderLeftColor: "var(--color-warning)" }}>
          <span className="metric-title">Needs Revision (🟡)</span>
          <span className="metric-value">
            {solvedProblems.filter((p) => p.status === "Needs Revision").length}
          </span>
        </div>
      </div>

      <div className="split-view">
        {/* Summary by Topic */}
        <div className="glass-card">
          <h3 style={{ marginBottom: "1.5rem" }}>Solved by Topic</h3>
          {progressSummary && progressSummary.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {progressSummary.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.75rem 1rem",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                    borderRadius: "8px",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{item.topic}</span>
                  <span className="badge easy" style={{ minWidth: "30px", justifyContent: "center" }}>
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>
              No progress registered yet.
            </p>
          )}
        </div>

        {/* Log List */}
        <div className="glass-card">
          <h3 style={{ marginBottom: "1.5rem" }}>All Solved Problems</h3>
          {solvedProblems && solvedProblems.length > 0 ? (
            <div className="log-list">
              {solvedProblems.map((problem) => {
                const isExpanded = expandedProblemId === problem.id;
                const statusDotClass =
                  problem.status === "Mastered"
                    ? "mastered"
                    : problem.status === "Needs Revision"
                    ? "needs-revision"
                    : "struggled";

                return (
                  <div key={problem.id} className="log-item">
                    <div
                      className="log-item-header"
                      onClick={() => onToggleExpand(problem.id)}
                    >
                      <div className="log-item-info">
                        <span className="status-tag">
                          <span className={`status-dot ${statusDotClass}`}></span>
                        </span>
                        <span
                          className={`badge ${problem.difficulty.toLowerCase()}`}
                          style={{ fontSize: "0.65rem" }}
                        >
                          {problem.difficulty}
                        </span>
                        <span className="log-item-title">{problem.topic}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                          {problem.date_solved ? problem.date_solved.substring(0, 10) : ""}
                        </span>
                        <button
                          className="btn btn-danger"
                          style={{ padding: "0.35rem 0.5rem", borderRadius: "6px" }}
                          onClick={(e) => onDeleteProblem(problem.id, e)}
                          disabled={loading}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="log-item-body">
                        <div>
                          <strong
                            style={{
                              color: "var(--accent-cyan)",
                              fontSize: "0.9rem",
                              display: "block",
                              marginBottom: "0.25rem",
                            }}
                          >
                            Question Details:
                          </strong>
                          <p className="pre-wrap">{problem.question}</p>
                        </div>

                        {problem.notes && (
                          <div>
                            <strong
                              style={{
                                color: "var(--accent-purple)",
                                fontSize: "0.9rem",
                                display: "block",
                                marginBottom: "0.25rem",
                              }}
                            >
                              Key Takeaways & Complexity:
                            </strong>
                            <p className="pre-wrap" style={{ fontStyle: "italic" }}>
                              {problem.notes}
                            </p>
                          </div>
                        )}

                        {problem.solution_code && (
                          <div>
                            <strong
                              style={{
                                color: "var(--accent-blue)",
                                fontSize: "0.9rem",
                                display: "block",
                                marginBottom: "0.25rem",
                              }}
                            >
                              Solution Code:
                            </strong>
                            <code className="code-block">{problem.solution_code}</code>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>
              No solved problems found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
