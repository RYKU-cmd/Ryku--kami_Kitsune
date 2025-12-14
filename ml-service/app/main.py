from fastapi import FastAPI
from app.routers.predict import router as predict_router

app = FastAPI()
@app.get("/")
def home():
    return {"message": "Hello World"}