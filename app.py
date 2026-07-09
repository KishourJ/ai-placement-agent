# pyrefly: ignore [missing-import]
import streamlit as st

from modules import dsa, aptitude, scheduler, database, ai_agent


# Initialize the database (creates table if it doesn't exist yet)
database.init_db()

st.title("🎯 AI Placement Preparation Agent")

# --- Sidebar Navigation ---
st.sidebar.title("Navigation")
page = st.sidebar.radio(
    "Go to:",
    ["DSA Practice", "Aptitude", "Study Schedule", "Progress Tracker", "AI Assistant"]
)

# --- Page 1: DSA Practice ---
if page == "DSA Practice":
    st.header("DSA Question Generator")

    if st.button("Generate Random Question"):
        question = dsa.get_random_question()
        st.session_state.current_question = question  # remember it across reruns

    if "current_question" in st.session_state:
        q = st.session_state.current_question
        st.subheader(q["topic"])
        st.write(f"**Difficulty:** {q['difficulty']}")
        st.write(f"**Question:** {q['question']}")

        st.markdown("---")
        st.subheader("Log Your Solution")
        solution_code = st.text_area("Your Solution Code (Optional)", height=150, help="Paste your solution code here.")
        notes = st.text_area("Notes / Key Takeaways (Optional)", height=80, help="Any key logic, time/space complexity notes.")
        status = st.selectbox("Current Mastery Status", ["Mastered", "Needs Revision", "Struggled"])

        if st.button("✅ Mark as Solved"):
            database.add_solved_problem(
                q["topic"],
                q["question"],
                q["difficulty"],
                solution_code=solution_code if solution_code else None,
                notes=notes if notes else None,
                status=status
            )
            st.success("Saved to your progress log!")

# --- Page 2: Aptitude ---
elif page == "Aptitude":
    st.header("Aptitude Topic Suggestion")

    if st.button("Suggest a Topic"):
        topic = aptitude.get_random_topic()
        st.subheader(topic["topic"])
        st.write(f"**Category:** {topic['category']}")
        st.write(f"**Tip:** {topic['tip']}")

# --- Page 3: Study Schedule ---
elif page == "Study Schedule":
    st.header("Today's Study Schedule")

    day_name, schedule = scheduler.get_today_schedule()
    st.subheader(f"📅 {day_name}")

    for task in schedule:
        st.write(f"- {task}")

# --- Page 4: Progress Tracker ---
elif page == "Progress Tracker":
    st.header("Your Progress")

    summary = database.get_progress_summary()

    if not summary:
        st.info("No problems solved yet. Go solve some DSA questions!")
    else:
        col1, col2 = st.columns(2)

        with col1:
            st.subheader("By Topic")
            for topic, count in summary:
                st.write(f"**{topic}:** {count} solved")

        with col2:
            st.subheader("All Solved Problems")
            all_solved = database.get_all_solved()
            for problem_id, topic, question, difficulty, date, solution_code, notes, status in all_solved:
                status_emoji = "🟢" if status == "Mastered" else "🟡" if status == "Needs Revision" else "🔴"
                with st.expander(f"{status_emoji} [{difficulty}] {topic} - {question[:30]}..."):
                    st.write(f"**Full Question:** {question}")
                    st.write(f"**Solved on:** {date}")
                    st.write(f"**Mastery Status:** {status}")
                    if notes:
                        st.info(f"**Notes:**\n{notes}")
                    if solution_code:
                        st.code(solution_code, language="python")
                    if st.button("🗑️ Delete Log", key=f"del_{problem_id}"):
                        database.delete_solved_problem(problem_id)
                        st.rerun()
elif page == "AI Assistant":
    st.header("🤖 AI-Powered Tools")

    st.subheader("Generate a Fresh DSA Question")
    difficulty = st.selectbox("Difficulty", ["Easy", "Medium", "Hard"])
    topic_input = st.text_input("Specific topic (optional)")

    if st.button("Generate AI Question"):
        with st.spinner("Asking Gemini..."):
            topic_value = topic_input if topic_input else None
            ai_question = ai_agent.generate_dsa_question(difficulty=difficulty, topic=topic_value)
        st.write(ai_question)

    st.divider()

    st.subheader("Personalized Interview Tips")
    if st.button("Get My Tips"):
        with st.spinner("Analyzing your progress..."):
            tips = ai_agent.generate_interview_tips()
        st.write(tips)


st.divider()

st.subheader("📊 What Should I Study Next?")
if st.button("Analyze My Progress"):
    with st.spinner("Analyzing your solved problems..."):
        recommendation = ai_agent.get_study_recommendation()
    st.write(recommendation)
