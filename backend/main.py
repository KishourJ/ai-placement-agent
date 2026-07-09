from modules import dsa, aptitude, scheduler, database, ai_agent


def show_menu():
    print("\n=== AI Placement Preparation Agent ===")
    print("1. Generate DSA Question (offline)")
    print("2. Mark a DSA Question as Solved")
    print("3. View Today's Study Schedule")
    print("4. Suggest Aptitude Topic")
    print("5. View Progress Summary")
    print("6. Generate DSA Question (AI-powered)")
    print("7. Get AI Interview Tips")
    print("8. What Should I Study Next? (Smart Recommendation)")
    print("9. Exit")


def main():
    database.init_db()

    while True:
        show_menu()
        choice = input("Enter your choice: ")

        if choice == "1":
            question = dsa.get_random_question()
            print("\n" + dsa.format_question(question))

        elif choice == "2":
            topic = input("Topic solved: ")
            ques = input("Question text: ")
            diff = input("Difficulty (Easy/Medium/Hard): ")
            code = input("Solution Code (optional, press Enter to skip): ")
            notes = input("Notes (optional, press Enter to skip): ")
            status = input("Status (Mastered/Needs Revision/Struggled, default Mastered): ") or "Mastered"
            database.add_solved_problem(topic, ques, diff, code or None, notes or None, status)
            print("\n✅ Saved to your progress log!")

        elif choice == "3":
            day_name, schedule = scheduler.get_today_schedule()
            print("\n" + scheduler.format_schedule(day_name, schedule))

        elif choice == "4":
            topic = aptitude.get_random_topic()
            print("\n" + aptitude.format_topic(topic))

        elif choice == "5":
            summary = database.get_progress_summary()
            if not summary:
                print("\nNo problems solved yet. Get started!")
            else:
                print("\n--- Your Progress ---")
                for topic, count in summary:
                    print(f"  {topic}: {count} solved")

        elif choice == "6":
            print("\nGenerating with Gemini... please wait.")
            ai_question = ai_agent.generate_dsa_question()
            print("\n" + ai_question)

        elif choice == "7":
            print("\nAnalyzing your progress with Gemini...")
            tips = ai_agent.generate_interview_tips()
            print("\n" + tips)

        elif choice == "8":
            print("\nAnalyzing your solved problems...")
            recommendation = ai_agent.get_study_recommendation()
            print("\n" + recommendation)

        elif choice == "9":
            print("\nGoodbye! Keep practicing. 👋")
            break


if __name__ == "__main__":
    main()
