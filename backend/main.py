from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()
# This allows your React frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)   

class CodeSubmission(BaseModel):
    code : str
    error_message : str

@app.post("/submit")
def submit_code(submission:CodeSubmission):
  return{
    "received_code":submission.code,
    "received_error":submission.error_message,
    "message": "Backend received your submission successfully."
    }

@app.get("/health")
def health_check():
    return {"status": "ok", "project": "DebugMentor"}