APTITUDE_TOPICS = [
    {
        "category": "Quantitative",
        "topic": "Percentages",
        "tip": "Practice converting fractions to percentages quickly without a calculator."
    },
    {
        "category": "Quantitative",
        "topic": "Time and Work",
        "tip": "Master the LCM method for combined work problems."
    },
    {
        "category": "Logical Reasoning",
        "topic": "Blood Relations",
        "tip": "Draw a family tree diagram for every question — don't solve in your head."
    },
    {
        "category": "Logical Reasoning",
        "topic": "Coding-Decoding",
        "tip": "Identify the pattern shift in alphabets first before decoding."
    },
    {
        "category": "Verbal",
        "topic": "Reading Comprehension",
        "tip": "Read the questions first, then skim the passage for answers."
    },
]


def get_random_topic():
    import random
    return random.choice(APTITUDE_TOPICS)


def get_topics_by_category(category_name):
    results = []
    for topic in APTITUDE_TOPICS:
        if topic["category"] == category_name:
            results.append(topic)
    return results


def format_topic(topic):
    return (
        f"Category: {topic['category']}\n"
        f"Topic: {topic['topic']}\n"
        f"Tip: {topic['tip']}"
    )