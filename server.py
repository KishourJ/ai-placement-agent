from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from modules import database, dsa, aptitude, scheduler, ai_agent

# Initialize the database (creates table & runs migrations if needed)
database.init_db()

app = FastAPI(title="AI Placement Preparation Agent API")

# Configure CORS so React (Vite) frontend running on port 5173 can interact with it
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LogProblemRequest(BaseModel):
    topic: str
    question: str
    difficulty: str
    solution_code: Optional[str] = None
    notes: Optional[str] = None
    status: str = "Mastered"

class AIQuestionRequest(BaseModel):
    difficulty: str = "Medium"
    topic: Optional[str] = None

def parse_ai_question(text: str):
    if text.startswith("⚠️"):
        raise HTTPException(status_code=500, detail=text)
    
    topic = "AI Generated"
    difficulty = "Medium"
    question = text
    
    # Try parsing based on standard tags
    text_lower = text.lower()
    t_idx = text_lower.find("topic:")
    d_idx = text_lower.find("difficulty:")
    q_idx = text_lower.find("question:")
    
    if t_idx != -1 and d_idx != -1 and q_idx != -1:
        # Extract Topic
        if t_idx < d_idx:
            topic = text[t_idx + len("topic:"):d_idx].strip()
        else:
            topic = text[t_idx + len("topic:"):].strip()
            
        # Extract Difficulty
        if d_idx < q_idx:
            difficulty = text[d_idx + len("difficulty:"):q_idx].strip()
        else:
            difficulty = text[d_idx + len("difficulty:"):].strip()
            
        # Extract Question
        question = text[q_idx + len("question:"):].strip()
    
    return {
        "topic": topic,
        "difficulty": difficulty,
        "question": question
    }

@app.get("/api/dsa/question/random")
def get_random_dsa_question():
    try:
        q = dsa.get_random_question()
        return q
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/dsa/question/generate")
def generate_ai_question(req: AIQuestionRequest):
    try:
        raw_output = ai_agent.generate_dsa_question(difficulty=req.difficulty, topic=req.topic)
        parsed = parse_ai_question(raw_output)
        return parsed
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/dsa/solve")
def log_solved_problem(req: LogProblemRequest):
    try:
        database.add_solved_problem(
            topic=req.topic,
            question=req.question,
            difficulty=req.difficulty,
            solution_code=req.solution_code,
            notes=req.notes,
            status=req.status
        )
        return {"status": "success", "message": "Saved to your progress log!"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/aptitude/suggest")
def suggest_aptitude_topic():
    try:
        return aptitude.get_random_topic()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/schedule")
def get_study_schedule():
    try:
        day_name, schedule_tasks = scheduler.get_today_schedule()
        return {
            "day_name": day_name,
            "tasks": schedule_tasks
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/progress/summary")
def get_progress_summary():
    try:
        summary = database.get_progress_summary()
        return [{"topic": row[0], "count": row[1]} for row in summary]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/progress/solved")
def get_all_solved_problems():
    try:
        all_solved = database.get_all_solved()
        result = []
        for row in all_solved:
            result.append({
                "id": row[0],
                "topic": row[1],
                "question": row[2],
                "difficulty": row[3],
                "date_solved": row[4],
                "solution_code": row[5],
                "notes": row[6],
                "status": row[7]
            })
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/progress/solved/{problem_id}")
def delete_solved_problem(problem_id: int):
    try:
        database.delete_solved_problem(problem_id)
        return {"status": "success", "message": "Problem removed from progress log."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/tips")
def get_ai_tips():
    try:
        tips = ai_agent.generate_interview_tips()
        return {"tips": tips}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/recommendation")
def get_ai_recommendation():
    try:
        recommendation = ai_agent.get_study_recommendation()
        return {"recommendation": recommendation}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="127.0.0.1", port=8000, reload=True)
