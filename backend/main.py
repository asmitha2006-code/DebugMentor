from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib 

app = FastAPI()

vectorizer=joblib.load("models/vectorizer.pkl")
type_classifier=joblib.load("models/error_type_classifier.pkl")
diff_classifier=joblib.load("models/error_diff_classifier.pkl")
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

class ErrorMessageInput(BaseModel):
   error_message : str

@app.post("/classify")
def classify_message(error:ErrorMessageInput):
   vec=vectorizer.transform([error.error_message])
   error_type=type_classifier.predict(vec)[0]
   difficulty=diff_classifier.predict(vec)[0]
   return{
      "error_type" : error_type,
      "difficulty" : difficulty
   }

@app.get("/health")
def health_check():
    return {"status": "ok", "project": "DebugMentor"}