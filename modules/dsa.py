import random

DSA_QUESTIONS = [
    {
        "topic": "Arrays",
        "question": "Find the maximum subarray sum (Kadane's Algorithm).",
        "difficulty": "Medium"
    },
    {
        "topic": "Strings",
        "question": "Check if a string is a valid palindrome.",
        "difficulty": "Easy"
    },
    {
        "topic": "Linked List",
        "question": "Reverse a singly linked list.",
        "difficulty": "Easy"
    },
    {
        "topic": "Trees",
        "question": "Find the height of a binary tree.",
        "difficulty": "Easy"
    },
    {
        "topic": "Dynamic Programming",
        "question": "Solve the 0/1 Knapsack problem.",
        "difficulty": "Hard"
    },
    {
        "topic": "Graphs",
        "question": "Implement BFS traversal of a graph.",
        "difficulty": "Medium"
    },
]


def get_random_question():
    question = random.choice(DSA_QUESTIONS)
    return question


def format_question(question):
    return (
        f"Topic: {question['topic']}\n"
        f"Difficulty: {question['difficulty']}\n"
        f"Question: {question['question']}"
    )