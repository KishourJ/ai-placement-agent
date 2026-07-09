# pyrefly: ignore [missing-import]
from google import genai
from modules import database

client = genai.Client()

MODEL_NAME = "gemini-2.5-flash"


def generate_dsa_question(difficulty="Medium", topic=None):
    topic_instruction = f" on the topic of {topic}" if topic else ""

    prompt = (
        f"Generate one DSA (Data Structures & Algorithms) interview practice question"
        f"{topic_instruction} at {difficulty} difficulty. "
        f"Respond in this exact format, nothing else:\n"
        f"Topic: <topic>\n"
        f"Difficulty: <difficulty>\n"
        f"Question: <the question text>"
    )

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"⚠️ Couldn't generate a question right now ({e}). Try again in a moment."


def generate_interview_tips():
    summary = database.get_progress_summary()

    if not summary:
        progress_text = "The student hasn't solved any problems yet."
    else:
        lines = [f"{topic}: {count} solved" for topic, count in summary]
        progress_text = "Student's solved problems so far:\n" + "\n".join(lines)

    prompt = (
        f"You are a placement preparation coach for a computer science student. "
        f"{progress_text}\n\n"
        f"Based on this, give 3 short, specific, encouraging interview preparation tips. "
        f"Point out which topics they should focus on next given what they've already practiced. "
        f"Keep it under 100 words total."
    )

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"⚠️ Couldn't generate tips right now ({e}). Try again in a moment."

def analyze_weak_areas():
    breakdown = database.get_topic_difficulty_breakdown()

    if not breakdown:
        return "no_data", "You haven't solved any problems yet — start with some Easy questions!"

    # Build a dictionary: { topic: {difficulty: count} }
    topic_map = {}
    for topic, difficulty, count in breakdown:
        if topic not in topic_map:
            topic_map[topic] = {}
        topic_map[topic][difficulty] = count

    # Rule-based detection: find topics with Easy solved but no Medium/Hard attempted
    gaps = []
    for topic, difficulties in topic_map.items():
        easy_count = difficulties.get("Easy", 0)
        medium_count = difficulties.get("Medium", 0)
        hard_count = difficulties.get("Hard", 0)

        if easy_count > 0 and medium_count == 0:
            gaps.append(f"{topic}: solved {easy_count} Easy but 0 Medium")
        if medium_count > 0 and hard_count == 0:
            gaps.append(f"{topic}: solved {medium_count} Medium but 0 Hard")

    all_topics_practiced = list(topic_map.keys())

    return gaps, all_topics_practiced


def get_study_recommendation():
    gaps, topics_practiced = analyze_weak_areas()

    if gaps == "no_data":
        return topics_practiced  # this is actually the "no data" message in this case

    if not gaps:
        facts = f"Topics practiced so far: {', '.join(topics_practiced)}. No clear difficulty gaps detected — good balanced progress."
    else:
        facts = "Detected gaps:\n" + "\n".join(gaps)

    prompt = (
        f"You are a placement prep coach. Here is a factual analysis of a student's solved DSA problems:\n\n"
        f"{facts}\n\n"
        f"Based ONLY on these facts, recommend what they should study next. "
        f"Be specific (mention exact topics/difficulty) and encouraging. Keep it under 80 words."
    )

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt
        )
        return response.text
    except Exception as e:
        return f"⚠️ Couldn't generate a recommendation right now ({e})."
