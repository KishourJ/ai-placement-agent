import React, { useState, useEffect } from "react";
import * as api from "./api";

function App() {
  const [activeTab, setActiveTab] = useState("DSA Practice");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // App States
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [solutionCode, setSolutionCode] = useState("");
  const [notes, setNotes] = useState("");
  const [masteryStatus, setMasteryStatus] = useState("Mastered");

  // Aptitude States
  const [aptitudeTopic, setAptitudeTopic] = useState(null);

  // Schedule States
  const [scheduleData, setScheduleData] = useState({ day_name: "", tasks: [] });

  // Progress States
  const [progressSummary, setProgressSummary] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [expandedProblemId, setExpandedProblemId] = useState(null);

  // AI Assistant States
  const [aiTips, setAiTips] = useState("");
  const [aiRecommendation, setAiRecommendation] = useState("");

  // Input states for AI question generator
  const [aiDifficulty, setAiDifficulty] = useState("Medium");
  const [aiTopicInput, setAiTopicInput] = useState("");

  // Fetch initial data when entering certain tabs
  useEffect(() => {
    if (activeTab === "Study Schedule") {
      fetchSchedule();
    } else if (activeTab === "Progress Tracker") {
      fetchProgressData();
    }
  }, [activeTab]);

  const clearMessages = () => {
    setError(null);
    setSuccessMsg(null);
  };

  // --- API Calls ---

  const fetchSchedule = async () => {
    setLoading(true);
    clearMessages();
    try {
      const data = await api.getStudySchedule();
      setScheduleData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgressData = async () => {
    setLoading(true);
    clearMessages();
    try {
      const summary = await api.getProgressSummary();
      const list = await api.getAllSolvedProblems();
      setProgressSummary(summary);
      setSolvedProblems(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetRandomQuestion = async () => {
    setLoading(true);
    clearMessages();
    try {
      const q = await api.getRandomQuestion();
      setCurrentQuestion(q);
      setSolutionCode("");
      setNotes("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAIQuestion = async () => {
    setLoading(true);
    clearMessages();
    try {
      const q = await api.generateAIQuestion(aiDifficulty, aiTopicInput);
      setCurrentQuestion(q);
      setSolutionCode("");
      setNotes("");
      setSuccessMsg("AI Question generated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSolution = async (e) => {
    e.preventDefault();
    if (!currentQuestion) return;
    setLoading(true);
    clearMessages();
    try {
      const payload = {
        topic: currentQuestion.topic,
        question: currentQuestion.question,
        difficulty: currentQuestion.difficulty,
        solution_code: solutionCode || null,
        notes: notes || null,
        status: masteryStatus,
      };
      await api.logSolvedProblem(payload);
      setSuccessMsg("✅ Solved problem logged successfully to your progress!");
      // Optionally reset form
      setSolutionCode("");
      setNotes("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetAptitudeTopic = async () => {
    setLoading(true);
    clearMessages();
    try {
      const data = await api.suggestAptitudeTopic();
      setAptitudeTopic(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProblem = async (problemId, e) => {
    e.stopPropagation(); // Avoid triggering accordion toggle
    if (!window.confirm("Are you sure you want to delete this log?")) return;
    setLoading(true);
    clearMessages();
    try {
      await api.deleteSolvedProblem(problemId);
      setSuccessMsg("Problem deleted successfully.");
      // Refresh list
      const summary = await api.getProgressSummary();
      const list = await api.getAllSolvedProblems();
      setProgressSummary(summary);
      setSolvedProblems(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetAITips = async () => {
    setLoading(true);
    clearMessages();
    setAiTips("");
    try {
      const tips = await api.getAITips();
      setAiTips(tips);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGetAIRecommendation = async () => {
    setLoading(true);
    clearMessages();
    setAiRecommendation("");
    try {
      const rec = await api.getAIRecommendation();
      setAiRecommendation(rec);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleProblemExpanded = (id) => {
    setExpandedProblemId(expandedProblemId === id ? null : id);
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="logo-container">
          <span className="logo-icon">🎯</span>
          <h1 className="logo-text">AI Placement Agent</h1>
        </div>

        <nav className="nav-links">
          {["DSA Practice", "Aptitude", "Study Schedule", "Progress Tracker", "AI Assistant"].map((tab) => (
            <button
              key={tab}
              className={`nav-button ${activeTab === tab ? "active" : ""}`}
              onClick={() => {
                setActiveTab(tab);
                clearMessages();
              }}
            >
              <span>{tab === "DSA Practice" ? "💻" : tab === "Aptitude" ? "🧠" : tab === "Study Schedule" ? "📅" : tab === "Progress Tracker" ? "📊" : "🤖"}</span>
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Panel Content */}
      <main className="main-content">
        {/* Status Alerts */}
        {error && <div className="alert alert-error">⚠️ {error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        {/* --- Tab 1: DSA Practice --- */}
        {activeTab === "DSA Practice" && (
          <div className="tab-content">
            <div className="page-header">
              <h2 className="page-title">DSA Practice</h2>
              <p className="page-subtitle">Solve curated questions or generate customized practice prompts with Gemini.</p>
            </div>

            <div className="split-view">
              {/* Question Generation Section */}
              <div className="glass-card">
                <h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>Generate Question</h3>
                
                <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                  <button className="btn btn-secondary" onClick={handleGetRandomQuestion} disabled={loading}>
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
                    placeholder="e.g. Recursion, Slidind Window..."
                    value={aiTopicInput}
                    onChange={(e) => setAiTopicInput(e.target.value)}
                  />
                </div>

                <button className="btn btn-primary" onClick={handleGenerateAIQuestion} disabled={loading} style={{ width: "100%" }}>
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
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span className={`badge ${currentQuestion.difficulty.toLowerCase()}`}>
                        {currentQuestion.difficulty}
                      </span>
                      <span style={{ color: "var(--accent-cyan)", fontWeight: 600 }}>{currentQuestion.topic}</span>
                    </div>

                    <h3 style={{ marginBottom: "1rem" }}>Question</h3>
                    <p className="pre-wrap" style={{ marginBottom: "2rem", color: "var(--text-primary)" }}>{currentQuestion.question}</p>

                    <form onSubmit={handleSaveSolution}>
                      <h4 style={{ marginBottom: "1rem", borderBottom: "1px solid var(--border-color)", paddingBottom: "0.5rem" }}>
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

                      <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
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
        )}

        {/* --- Tab 2: Aptitude --- */}
        {activeTab === "Aptitude" && (
          <div className="tab-content">
            <div className="page-header">
              <h2 className="page-title">Aptitude Suggestion</h2>
              <p className="page-subtitle">Strengthen logical, quantitative, and verbal topics for corporate assessment tests.</p>
            </div>

            <div className="glass-card" style={{ maxWidth: "600px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <button className="btn btn-primary" onClick={handleGetAptitudeTopic} disabled={loading}>
                  Suggest Aptitude Topic
                </button>
              </div>

              {aptitudeTopic ? (
                <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <span className="badge medium" style={{ background: "rgba(168, 85, 247, 0.1)", color: "var(--accent-purple)", borderColor: "rgba(168, 85, 247, 0.2)" }}>
                      {aptitudeTopic.category}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem", color: "#fff" }}>{aptitudeTopic.topic}</h3>
                  
                  <div style={{ backgroundColor: "rgba(6, 182, 212, 0.05)", borderLeft: "4px solid var(--accent-cyan)", padding: "1.25rem", borderRadius: "0 8px 8px 0" }}>
                    <strong style={{ display: "block", marginBottom: "0.25rem", color: "var(--accent-cyan)", fontSize: "0.9rem", textTransform: "uppercase" }}>Preparation Tip:</strong>
                    <p style={{ color: "var(--text-primary)", fontStyle: "italic" }}>"{aptitudeTopic.tip}"</p>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--text-secondary)" }}>
                  <p>Click the button above to suggest a preparation topic and check its visual tip.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- Tab 3: Study Schedule --- */}
        {activeTab === "Study Schedule" && (
          <div className="tab-content">
            <div className="page-header">
              <h2 className="page-title">Today's Study Schedule</h2>
              <p className="page-subtitle">Your structured daily schedule adjusted dynamically for weekdays and weekends.</p>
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
                      // Separate time and task name if they have a colon
                      const colonIdx = task.indexOf(":");
                      let timeStr = "";
                      let descStr = task;
                      if (colonIdx !== -1) {
                        timeStr = task.substring(0, colonIdx + 4).trim(); // Approximate match for AM/PM
                        descStr = task.substring(colonIdx + 4).trim();
                      }
                      
                      return (
                        <div key={index} className="task-item">
                          {timeStr ? (
                            <span className="task-time">{timeStr}</span>
                          ) : (
                            <span className="task-time">Slot {index + 1}</span>
                          )}
                          <span style={{ fontSize: "1rem" }}>{descStr.startsWith(":") ? descStr.substring(1).trim() : descStr}</span>
                        </div>
                      );
                    })
                  ) : (
                    <p style={{ color: "var(--text-secondary)", textAlign: "center", padding: "2rem 0" }}>No tasks set for today.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- Tab 4: Progress Tracker --- */}
        {activeTab === "Progress Tracker" && (
          <div className="tab-content">
            <div className="page-header">
              <h2 className="page-title">Your Progress Tracker</h2>
              <p className="page-subtitle">Monitor your statistics and look through all logged solutions and mastery ratings.</p>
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
                  {solvedProblems.filter(p => p.status === "Mastered").length}
                </span>
              </div>
              <div className="glass-card metric-card" style={{ borderLeftColor: "var(--color-warning)" }}>
                <span className="metric-title">Needs Revision (🟡)</span>
                <span className="metric-value">
                  {solvedProblems.filter(p => p.status === "Needs Revision").length}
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
                      <div key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 1rem", backgroundColor: "rgba(255, 255, 255, 0.02)", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                        <span style={{ fontWeight: 600 }}>{item.topic}</span>
                        <span className="badge easy" style={{ minWidth: "30px", justifyContent: "center" }}>{item.count}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>No progress registered yet.</p>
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
                          <div className="log-item-header" onClick={() => toggleProblemExpanded(problem.id)}>
                            <div className="log-item-info">
                              <span className={`status-tag`}>
                                <span className={`status-dot ${statusDotClass}`}></span>
                              </span>
                              <span className={`badge ${problem.difficulty.toLowerCase()}`} style={{ fontSize: "0.65rem" }}>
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
                                onClick={(e) => handleDeleteProblem(problem.id, e)}
                                disabled={loading}
                              >
                                🗑️
                              </button>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="log-item-body">
                              <div>
                                <strong style={{ color: "var(--accent-cyan)", fontSize: "0.9rem", display: "block", marginBottom: "0.25rem" }}>Question Details:</strong>
                                <p className="pre-wrap">{problem.question}</p>
                              </div>
                              
                              {problem.notes && (
                                <div>
                                  <strong style={{ color: "var(--accent-purple)", fontSize: "0.9rem", display: "block", marginBottom: "0.25rem" }}>Key Takeaways & Complexity:</strong>
                                  <p className="pre-wrap" style={{ fontStyle: "italic" }}>{problem.notes}</p>
                                </div>
                              )}

                              {problem.solution_code && (
                                <div>
                                  <strong style={{ color: "var(--accent-blue)", fontSize: "0.9rem", display: "block", marginBottom: "0.25rem" }}>Solution Code:</strong>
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
                  <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>No solved problems found.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- Tab 5: AI Assistant --- */}
        {activeTab === "AI Assistant" && (
          <div className="tab-content">
            <div className="page-header">
              <h2 className="page-title">🤖 AI Placement Assistant</h2>
              <p className="page-subtitle">Get personalized interview tips and dynamically customized study schedules from Gemini based on your records.</p>
            </div>

            <div className="grid-2">
              {/* Interview Tips Card */}
              <div className="glass-card">
                <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                  <span>🎯</span> Personalized Interview Tips
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                  Gemini analyzes your mastery ratings and topic counts to generate customized advice.
                </p>
                
                <button className="btn btn-primary" onClick={handleGetAITips} disabled={loading} style={{ width: "100%", marginBottom: "1.5rem" }}>
                  Generate Interview Tips
                </button>

                {aiTips && (
                  <div style={{ backgroundColor: "rgba(59, 130, 246, 0.05)", borderLeft: "4px solid var(--accent-blue)", padding: "1.25rem", borderRadius: "0 8px 8px 0" }}>
                    <h4 style={{ color: "var(--accent-blue)", marginBottom: "0.5rem", fontSize: "0.95rem" }}>Tips for Success:</h4>
                    <p className="pre-wrap" style={{ color: "var(--text-primary)", fontSize: "0.95rem" }}>{aiTips}</p>
                  </div>
                )}
              </div>

              {/* Study Recommendation Card */}
              <div className="glass-card">
                <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                  <span>📊</span> Study Recommendations
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                  Analyze difficulty curves and missing steps to discover what you should practice next.
                </p>

                <button className="btn btn-primary" onClick={handleGetAIRecommendation} disabled={loading} style={{ width: "100%", marginBottom: "1.5rem" }}>
                  Analyze Progress & Recommend
                </button>

                {aiRecommendation && (
                  <div style={{ backgroundColor: "rgba(168, 85, 247, 0.05)", borderLeft: "4px solid var(--accent-purple)", padding: "1.25rem", borderRadius: "0 8px 8px 0" }}>
                    <h4 style={{ color: "var(--accent-purple)", marginBottom: "0.5rem", fontSize: "0.95rem" }}>Next Steps Study Plan:</h4>
                    <p className="pre-wrap" style={{ color: "var(--text-primary)", fontSize: "0.95rem" }}>{aiRecommendation}</p>
                  </div>
                )}
              </div>
            </div>

            {loading && (
              <div className="loading-container" style={{ justifyContent: "center", marginTop: "1rem" }}>
                <div className="spinner"></div>
                <span>Analyzing logs and talking to Gemini...</span>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
