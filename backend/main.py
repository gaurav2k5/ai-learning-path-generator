import requests

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Paste your real OpenRouter API key here
OPENROUTER_API_KEY = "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"

# FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home route
@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }

# AI roadmap route
@app.get("/generate-roadmap")
def generate_roadmap(data: dict):

    prompt = """
    Create a detailed learning roadmap.

    Career Goal: {goal}

    Skill Level: {level}

    Study Hours Per Day: {hours}

    Include:
    - monthly roadmap
    - technologies
    - projects
    - DSA topics
    - interview preparation
    """

    response = requests.post(
        url="https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json",
        },
        json={
            "model": "openai/gpt-3.5-turbo",
            "messages": [
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        }
    )

    data = response.json()

    if "choices" in data:
        return {
            "roadmap": data["choices"][0]["message"]["content"]
        }

    return {
        "error": data
    }