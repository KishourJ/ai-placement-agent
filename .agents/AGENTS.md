# AI Placement Preparation Agent - Developer Guidelines

These rules and guidelines apply when modifying or extending the AI Placement Preparation Agent workspace.

## Database Guidelines
* **Schema Safety**: The database is SQLite, located at `data/placement.db`. Any schema modifications must be performed safely in `modules/database.py` inside `init_db()` using SQL `ALTER TABLE` operations. Never delete or recreate the table in a way that destroys existing student logs.
* **Query Standards**: Keep queries clean, close connections properly, and retrieve all relevant columns (`id`, `topic`, `question`, `difficulty`, `date_solved`, `solution_code`, `notes`, `status`).

## UI & UX Standards
* **Streamlit UI**: Any modifications to `app.py` should focus on premium aesthetics. Use features like layout columns, container cards, custom expanders, and visual mastery markers (🟢 for Mastered, 🟡 for Needs Revision, 🔴 for Struggled).
* **Interactive Evaluation**: If implementing code inputs, use syntax highlighting (`st.code`) and format markdown strings gracefully.
* **CLI Sync**: Keep `main.py` in parity with any core database or functional modifications introduced in UI workflows so the CLI app remains fully functional.

## AI Integrations (Gemini)
* **SDK Usage**: Always use the modern `google-genai` client SDK (`from google import genai`) and initialize it as `genai.Client()`.
* **Default Model**: The project uses `gemini-2.5-flash` for helper prompts.
* **Graceful Failure**: Wrap all API calls in try-except blocks and provide helpful user-facing fallback messages if requests fail or if API keys are missing.
