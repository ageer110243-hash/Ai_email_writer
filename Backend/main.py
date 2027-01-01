import os
from typing import Literal

import groq
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

load_dotenv()
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")

app = FastAPI(title="AI Email Writer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_origin_regex=r"https://ai-email-writer-b8g6.*\.vercel\.app",
    allow_methods=["*"],
    allow_headers=["*"],
)


class EmailRequest(BaseModel):
    points: str = Field(min_length=3, max_length=2000)
    tone: Literal["formal", "friendly", "short"] = "formal"


@app.post("/generate")
def generate(request: EmailRequest):
    prompt = (
        f"Write a {request.tone} email in English based on these points. "
        "Start with a 'Subject:' line, then the email body. "
        "Do not invent names, dates or facts. Use [Name] where a name is unknown.\n\n"
        f"POINTS:\n{request.points}"
    )
    try:
        stream = groq.Groq().chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.5,
            stream=True,
        )
    except groq.GroqError as error:
        raise HTTPException(502, f"Groq error: {error}")

    text = (part.choices[0].delta.content or "" for part in stream if part.choices)
    return StreamingResponse(text, media_type="text/plain; charset=utf-8")