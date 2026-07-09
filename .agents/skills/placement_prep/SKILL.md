---
name: placement_prep
description: Rules and guidelines for adding DSA problems, generating aptitude quizzes, and assessing solutions using Gemini in the AI Placement Agent.
---
# Placement Prep Skill

This skill helps developer agents modify or build features for the AI Placement Preparation Agent.

## Key Subsystems
- **UI Module**: [app.py](file:///c:/Users/C%20THANIGAIVELAN/ai-placement-agent/app.py) handles the Streamlit frontend pages: DSA Practice, Aptitude, Study Schedule, Progress Tracker, AI Assistant.
- **AI Agent Module**: [ai_agent.py](file:///c:/Users/C%20THANIGAIVELAN/ai-placement-agent/modules/ai_agent.py) houses LLM prompting for DSA question generation, mock-interview tips, and progress recommendations.
- **Database Module**: [database.py](file:///c:/Users/C%20THANIGAIVELAN/ai-placement-agent/modules/database.py) uses SQLite to log topics, questions, solutions, notes, and mastery levels.

## Instructions
1. **Adding Features**: When implementing new features (e.g., interactive coding quizzes, timer tracking, mock interviews), update both the UI ([app.py](file:///c:/Users/C%20THANIGAIVELAN/ai-placement-agent/app.py)) and the CLI ([main.py](file:///c:/Users/C%20THANIGAIVELAN/ai-placement-agent/main.py)) interfaces.
2. **Backward Compatibility**: Keep SQLite database schema changes backwards-compatible by applying `ALTER TABLE` statements dynamically within `init_db()`.
3. **Streamlit Component Style**: Use modern Streamlit cards, metric widgets, and info notifications to deliver premium visual experiences.
