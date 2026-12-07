from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ClassRide Transit API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CommuteEstimate(BaseModel):
    route_name: str
    scheduled_travel_min: int
    delay_min: int
    buffer_min: int
    recommended_leave_offset_min: int
    source: str


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "classride-python-api"}


@app.get("/api/v2/commute-estimate", response_model=CommuteEstimate)
def get_commute_estimate(
    travel_min: int = Query(85, ge=1, le=300),
    buffer_min: int = Query(10, ge=0, le=120),
    route_name: str = Query("Brampton -> Progress Campus"),
):
    delay_min = get_live_delay_minutes(route_name)
    total_lead_time = travel_min + delay_min + buffer_min

    return CommuteEstimate(
        route_name=route_name,
        scheduled_travel_min=travel_min,
        delay_min=delay_min,
        buffer_min=buffer_min,
        recommended_leave_offset_min=total_lead_time,
        source="gtfs-rt-ready-v2" if delay_min > 0 else "scheduled-fallback-v2",
    )


def get_live_delay_minutes(route_name: str) -> int:
    """
    Hook for GTFS-Realtime TripUpdates / Alerts parsing (TTC / GO Transit).
    Returns additional delay in minutes; defaults to 0 until live feed URLs are wired.
    """
    _ = route_name
    return 0
