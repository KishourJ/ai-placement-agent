import sqlite3
import os

# Path is always relative to this file's location, regardless of CWD
DB_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "placement.db")


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS solved_problems (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            topic TEXT NOT NULL,
            question TEXT NOT NULL,
            difficulty TEXT,
            date_solved TEXT
        )
    """)

    # Run migration to add new columns if they do not exist
    cursor.execute("PRAGMA table_info(solved_problems)")
    columns = [row[1] for row in cursor.fetchall()]

    if "solution_code" not in columns:
        cursor.execute("ALTER TABLE solved_problems ADD COLUMN solution_code TEXT")
    if "notes" not in columns:
        cursor.execute("ALTER TABLE solved_problems ADD COLUMN notes TEXT")
    if "status" not in columns:
        cursor.execute("ALTER TABLE solved_problems ADD COLUMN status TEXT DEFAULT 'Mastered'")

    conn.commit()
    conn.close()


def add_solved_problem(topic, question, difficulty, solution_code=None, notes=None, status="Mastered"):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO solved_problems (topic, question, difficulty, date_solved, solution_code, notes, status)
        VALUES (?, ?, ?, datetime('now'), ?, ?, ?)
    """, (topic, question, difficulty, solution_code, notes, status))
    conn.commit()
    conn.close()


def get_all_solved():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, topic, question, difficulty, date_solved, solution_code, notes, status
        FROM solved_problems
        ORDER BY date_solved DESC
    """)
    rows = cursor.fetchall()
    conn.close()
    return rows


def delete_solved_problem(problem_id):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM solved_problems WHERE id = ?", (problem_id,))
    conn.commit()
    conn.close()


def get_progress_summary():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT topic, COUNT(*) FROM solved_problems GROUP BY topic")
    summary = cursor.fetchall()
    conn.close()
    return summary


def get_topic_difficulty_breakdown():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT topic, difficulty, COUNT(*)
        FROM solved_problems
        GROUP BY topic, difficulty
    """)
    rows = cursor.fetchall()
    conn.close()
    return rows