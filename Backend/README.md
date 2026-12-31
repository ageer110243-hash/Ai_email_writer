# AI Email Writer: Backend

FastAPI server jo React se points aur tone leta hai, Ollama (`llama3.2`) se email likhwata hai
aur `subject` aur `body` wapas bhejta hai.

    React (port 5173)  →  FastAPI (port 8000)  →  Ollama llama3.2

## Files
| File | Kaam |
|---|---|
| `main.py` | poora API code |
| `requirements.txt` | Python libraries ki list |
| `.venv/` | is project ki alag Python libraries (khud banta hai) |

## Libraries
- **fastapi**: API banata hai
- **uvicorn**: FastAPI ko chalane wala server
- **ollama**: Python se model ko call karta hai
- **pydantic**: data check karta hai (FastAPI ke saath khud install hota hai)

## Zaroorat
Python 3.9+ aur [Ollama](https://ollama.com/download)

## Setup (sirf pehli dafa)
    cd backend
    python -m venv .venv
    .venv\Scripts\activate          (Mac/Linux: source .venv/bin/activate)
    pip install -r requirements.txt
    ollama pull llama3.2

## Chalana
    cd backend
    .venv\Scripts\activate
    uvicorn main:app --reload

`main:app` ka matlab: `main.py` file ke andar `app` object.
`--reload`: code save karte hi server dobara chalta hai.

- Server: http://127.0.0.1:8000
- Test page: http://127.0.0.1:8000/docs

## API

### POST /generate
Request:

    {"points": "2 din ki leave chahiye", "tone": "formal"}

| Field | Rule |
|---|---|
| `points` | zaroori, 3 se 2000 characters |
| `tone` | `formal` (default), `friendly` ya `short` |

Response:

    {"subject": "...", "body": "..."}

## `main.py` kaise kaam karta hai
1. `app = FastAPI(...)`: application banti hai.
2. **CORS**: React (5173) ko is API se baat karne ki ijazat deta hai.
3. `EmailRequest`: aane wale data ke rules.
4. `Email`: jane wale jawab ki shakal.
5. `@app.post("/generate")`: is address par POST request aaye to `generate()` chalta hai.
6. `prompt`: model ke liye hidayat, user ke points ke saath.
7. `ollama.chat()`: model ko call. `format=` JSON ki shakal tay karta hai,
   `temperature=0.5` jawab ko na zyada random rakhta hai na bilkul fixed.
8. `model_validate_json`: model ke jawab ko check karke wapas bhejta hai.

## Errors
| Code | Matlab | Hal |
|---|---|---|
| 422 | input ghalat hai | points aur tone check karein |
| 503 | Ollama band hai | Ollama app chalayein |
| 502 | model ka error ya adhoora jawab | dobara try karein, `ollama list` check karein |

## Aam masail
- `uvicorn is not recognized`: `.venv` activate karein.
- PowerShell activate na karne de: `Set-ExecutionPolicy -Scope Process RemoteSigned`
- `Could not import module "main"`: command `backend` folder ke andar chalayein.