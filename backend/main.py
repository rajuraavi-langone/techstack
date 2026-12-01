from __future__ import annotations

import json
import os
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

DATA_DIR = (
    Path("/tmp/stacksoul-data")
    if os.getenv("VERCEL")
    else Path(__file__).parent / "data"
)
DATA_FILE = DATA_DIR / "submissions.json"

app = FastAPI(
    title="StackSoul API",
    description="REST API for course enquiries, corporate training requests, and student reviews.",
    version="1.0.0",
)

allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _read_store() -> dict[str, list[dict]]:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not DATA_FILE.exists():
        initial = {"enquiries": [], "corporate_enquiries": [], "reviews": []}
        DATA_FILE.write_text(json.dumps(initial, indent=2), encoding="utf-8")
        return initial
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {"enquiries": [], "corporate_enquiries": [], "reviews": []}


def _write_store(data: dict[str, list[dict]]) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")


class CourseEnquiryRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=25)
    course: str = Field(..., min_length=2, max_length=120)
    message: str = Field(default="", max_length=2000)


class CorporateEnquiryRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(..., min_length=7, max_length=25)
    company_name: str = Field(..., min_length=2, max_length=150)
    training_requirement: str = Field(..., min_length=5, max_length=2000)


class ReviewRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    course: str = Field(..., min_length=2, max_length=120)
    rating: int = Field(default=5, ge=1, le=5)
    review: str = Field(..., min_length=10, max_length=1500)


class SubmissionResponse(BaseModel):
    status: Literal["success"]
    id: str
    message: str
    created_at: str


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "stacksoul-api"}


@app.post("/api/enquiries", response_model=SubmissionResponse, status_code=201)
def create_enquiry(payload: CourseEnquiryRequest) -> SubmissionResponse:
    store = _read_store()
    record_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    store["enquiries"].append(
        {
            "id": record_id,
            "created_at": created_at,
            **payload.model_dump(),
        }
    )
    _write_store(store)
    return SubmissionResponse(
        status="success",
        id=record_id,
        message="Thank you for your enquiry. Our team will contact you shortly.",
        created_at=created_at,
    )


@app.post("/api/corporate-enquiries", response_model=SubmissionResponse, status_code=201)
def create_corporate_enquiry(payload: CorporateEnquiryRequest) -> SubmissionResponse:
    store = _read_store()
    record_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    store["corporate_enquiries"].append(
        {
            "id": record_id,
            "created_at": created_at,
            **payload.model_dump(),
        }
    )
    _write_store(store)
    return SubmissionResponse(
        status="success",
        id=record_id,
        message="Corporate training request received. We will reach out to align with your team's specific needs.",
        created_at=created_at,
    )


@app.get("/api/reviews")
def list_reviews() -> dict[str, list[dict]]:
    store = _read_store()
    return {"reviews": store.get("reviews", [])}


@app.post("/api/reviews", response_model=SubmissionResponse, status_code=201)
def create_review(payload: ReviewRequest) -> SubmissionResponse:
    store = _read_store()
    record_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    if "reviews" not in store:
        store["reviews"] = []
    store["reviews"].append(
        {
            "id": record_id,
            "created_at": created_at,
            **payload.model_dump(),
        }
    )
    _write_store(store)
    return SubmissionResponse(
        status="success",
        id=record_id,
        message="Thank you for sharing your review with future students.",
        created_at=created_at,
    )
