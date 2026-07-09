const API_BASE_URL = "http://localhost:8000/api";

export async function getRandomQuestion() {
  const response = await fetch(`${API_BASE_URL}/dsa/question/random`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch random question");
  }
  return response.json();
}

export async function generateAIQuestion(difficulty, topic = "") {
  const response = await fetch(`${API_BASE_URL}/dsa/question/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ difficulty, topic: topic || null }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to generate AI question");
  }
  return response.json();
}

export async function logSolvedProblem(payload) {
  const response = await fetch(`${API_BASE_URL}/dsa/solve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to save progress");
  }
  return response.json();
}

export async function suggestAptitudeTopic() {
  const response = await fetch(`${API_BASE_URL}/aptitude/suggest`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to suggest aptitude topic");
  }
  return response.json();
}

export async function getStudySchedule() {
  const response = await fetch(`${API_BASE_URL}/schedule`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch study schedule");
  }
  return response.json();
}

export async function getProgressSummary() {
  const response = await fetch(`${API_BASE_URL}/progress/summary`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch progress summary");
  }
  return response.json();
}

export async function getAllSolvedProblems() {
  const response = await fetch(`${API_BASE_URL}/progress/solved`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch solved problems");
  }
  return response.json();
}

export async function deleteSolvedProblem(problemId) {
  const response = await fetch(`${API_BASE_URL}/progress/solved/${problemId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to delete solved problem");
  }
  return response.json();
}

export async function getAITips() {
  const response = await fetch(`${API_BASE_URL}/ai/tips`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch AI tips");
  }
  const data = await response.json();
  return data.tips;
}

export async function getAIRecommendation() {
  const response = await fetch(`${API_BASE_URL}/ai/recommendation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "Failed to fetch AI recommendation");
  }
  const data = await response.json();
  return data.recommendation;
}
