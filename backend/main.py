from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="WildEdge API", description="Conservation research platform starter", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.get("/")
def home():
    return {"project": "WildEdge", "message": "WildEdge backend is running", "version": "1.0.0"}

@app.get("/api/health")
def health():
    return {"status": "healthy", "service": "WildEdge API"}

@app.get("/api/modules")
def modules():
    return {"modules": ["dashboard", "species", "genome-comparison", "safety-review", "population-simulator", "habitat-intelligence", "research-reports"]}
