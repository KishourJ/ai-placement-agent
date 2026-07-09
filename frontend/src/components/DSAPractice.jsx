import React from "react";

export default function DSAPractice({
  loading,
  currentQuestion,
  solutionCode,
  setSolutionCode,
  notes,
  setNotes,
  masteryStatus,
  setMasteryStatus,
  aiDifficulty,
  setAiDifficulty,
  aiTopicInput,
  setAiTopicInput,
  onGetRandomQuestion,
  onGenerateAIQuestion,
  onSaveSolution,
}) {
  return (
    <div className="tab-content">
      <div className="page-header">
        <h2 className="page-title">DSA Practice</h2>
        <p className="page-subtitle">
          Solve curated questions or generate customized practice prompts with Gemini.
        </p>
      </div>

      <div className="split-view">
        {/* Question Generation Section */}
        <div className="glass-card">
          <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>Generate Question</h3>

          <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
            <button className="btn btn-secondary" onClick={onGetRandomQuestion} disabled={loading}>
              Random Question (Offline)
            </button>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid var(--border-color)", margin: "1.5rem 0" }} />

          <h4 style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>AI-Powered Generation</h4>

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty</label>
            <select
              id="difficulty"
              value={aiDifficulty}
              onChange={(e) => setAiDifficulty(e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topic (Optional)</label>
            <input
              id="topic"
              type="text"
              placeholder="e.g. Recursion, Sliding Window..."
              value={aiTopicInput}
              onChange={(e) => setAiTopicInput(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={onGenerateAIQuestion}
            disabled={loading}
            style={{ width: "100%" }}
          >
            Generate AI Question
          </button>

          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <span>Asking Gemini for a custom challenge...</span>
            </div>
          )}
        </div>

        {/* Current Question and Log Submission Section */}
        <div className="glass-card">
          {currentQuestion ? (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <span className={`badge ${currentQuestion.difficulty.toLowerCase()}`}>
                  {currentQuestion.difficulty}
                </span>
                <span style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>
                  {currentQuestion.topic}
                </span>
              </div>

              <h3 style={{ marginBottom: "1rem" }}>Question</h3>
              <p className="pre-wrap" style={{ marginBottom: "2rem", color: "var(--text-primary)" }}>
                {currentQuestion.question}
              </p>

              <form onSubmit={onSaveSolution}>
                <h4
                  style={{
                    marginBottom: "1rem",
                    borderBottom: "1px solid var(--border-color)",
                    paddingBottom: "0.5rem",
                  }}
                >
                  Log Your Solution
                </h4>

                <div className="form-group">
                  <label htmlFor="sol-code">Solution Code (Optional)</label>
                  <textarea
                    id="sol-code"
                    className="code-editor"
                    rows={6}
                    placeholder="Paste your solution code here..."
                    value={solutionCode}
                    onChange={(e) => setSolutionCode(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Complexity / Notes (Optional)</label>
                  <textarea
                    id="notes"
                    rows={3}
                    placeholder="Any key insights, Space and Time Complexity..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="status">Current Mastery Status</label>
                  <select
                    id="status"
                    value={masteryStatus}
                    onChange={(e) => setMasteryStatus(e.target.value)}
                  >
                    <option value="Mastered">Mastered 🟢</option>
                    <option value="Needs Revision">Needs Revision 🟡</option>
                    <option value="Struggled">Struggled 🔴</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  disabled={loading}
                >
                  ✅ Save Solution to Progress Log
                </button>
              </form>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--text-secondary)" }}>
              <span style={{ fontSize: "3rem", display: "block", marginBottom: "1rem" }}>💡</span>
              <p>No question loaded. Generate a random or AI question to start practice!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
