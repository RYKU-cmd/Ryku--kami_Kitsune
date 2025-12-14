
from fastapi import APIRouter, Header
from pydantic import BaseModel
from typing import Optional, Dict

router = APIRouter()

class Features(BaseModel):
    cpu_pct_avg_1h: float
    mem_mb_avg_1h: float
    proc_burst_count_15m: int
    outbound_rare_asn_count_24h: int

class PredictRequest(BaseModel):
    org_id: str
    device_id: str
    features: Features
    model: str

@router.post("/predict")
def predict_risk(payload: PredictRequest, authorization: Optional[str] = Header(None)):
    return {
        "received": payload,
        "jwt_used": authorization,
        "status": "prediction complete (mock)"
    }
