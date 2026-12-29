from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.database import check_database_connection
from app.routes.employees import router as employee_router
from app.routes.images import router as image_router

app = FastAPI(
    title="JALA Employee Management System",
    description="Backend API for the JALA Academy assessment",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "JALA Employee Management System API is running"
    }


@app.get("/health")
def health_check():
    try:
        check_database_connection()
        return {
            "status": "healthy",
            "database": "connected"
        }
    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Database connection failed: {str(error)}"
        )


# Register employee CRUD routes
app.include_router(employee_router)
app.include_router(image_router)
