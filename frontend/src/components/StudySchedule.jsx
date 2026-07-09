import React from "react";

export default function StudySchedule({ loading, scheduleData }) {
  return (
    <div className="tab-content">
      <div className="page-header">
        <h2 className="page-title">Today's Study Schedule</h2>
        <p className="page-subtitle">
          Your structured daily schedule adjusted dynamically for weekdays and weekends.
        </p>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <span>Loading your tasks...</span>
        </div>
      ) : (
        <div className="glass-card" style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <span>📅</span> {scheduleData.day_name || "Daily Target"}
          </h3>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {scheduleData.tasks && scheduleData.tasks.length > 0 ? (
              scheduleData.tasks.map((task, index) => {
                const colonIdx = task.indexOf(":");
                let timeStr = "";
                let descStr = task;
                if (colonIdx !== -1) {
                  timeStr = task.substring(0, colonIdx + 4).trim();
                  descStr = task.substring(colonIdx + 4).trim();
                }

                return (
                  <div key={index} className="task-item">
                    {timeStr ? (
                      <span className="task-time">{timeStr}</span>
                    ) : (
                      <span className="task-time">Slot {index + 1}</span>
                    )}
                    <span style={{ fontSize: "1rem" }}>
                      {descStr.startsWith(":") ? descStr.substring(1).trim() : descStr}
                    </span>
                  </div>
                );
              })
            ) : (
              <p style={{ color: "var(--text-secondary)", textAlign: "center", padding: "2rem 0" }}>
                No tasks set for today.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
