import datetime

WEEKDAY_SCHEDULE = [
    "9:00 - 10:30 AM : DSA Practice (2 problems)",
    "11:00 - 12:00 PM : Aptitude Practice",
    "5:00 - 6:00 PM : Revise core CS subjects (OS/DBMS/CN)",
    "8:00 - 9:00 PM : Mock interview Q&A / resume work",
]

WEEKEND_SCHEDULE = [
    "10:00 - 12:00 PM : DSA Practice (4-5 problems)",
    "2:00 - 3:30 PM : Mock test (Aptitude + Reasoning)",
    "4:00 - 5:00 PM : System Design / Project work",
    "7:00 - 8:00 PM : Review weak topics from the week",
]


def get_today_schedule():
    today = datetime.datetime.now()
    day_name = today.strftime("%A")  # e.g. "Monday"

    if day_name in ["Saturday", "Sunday"]:
        schedule = WEEKEND_SCHEDULE
    else:
        schedule = WEEKDAY_SCHEDULE

    return day_name, schedule


def format_schedule(day_name, schedule):
    lines = [f"Today is {day_name}. Here's your study plan:\n"]
    for task in schedule:
        lines.append(f"  • {task}")
    return "\n".join(lines)