import time
from collections import deque

from fastapi import APIRouter, HTTPException, Request

from app.core.config import get_settings
from app.schemas.waitlist import WaitlistIn

router = APIRouter(tags=["waitlist"])
recent_requests: dict[str, deque[float]] = {}


@router.post("/waitlist", status_code=201)
async def join_waitlist(payload: WaitlistIn, request: Request) -> dict[str, str]:
    settings = get_settings()
    client_ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    requests = recent_requests.setdefault(client_ip, deque())
    while requests and now - requests[0] > 60:
        requests.popleft()
    if len(requests) >= settings.waitlist_rate_limit:
        raise HTTPException(status_code=429, detail="Too many waitlist requests")
    requests.append(now)

    if not settings.supabase_url or not settings.supabase_service_role_key:
        raise HTTPException(status_code=503, detail="Waitlist service is not configured")

    try:
        from supabase import create_client

        supabase = create_client(
            settings.supabase_url,
            settings.supabase_service_role_key,
        )
        response = supabase.table("waitlist").insert(
            {
                "email": str(payload.email).lower(),
                "brand_name": payload.brand_name,
                "source": payload.source,
            }
        ).execute()
        if getattr(response, "error", None):
            raise HTTPException(status_code=400, detail="Could not join waitlist")
        return {"status": "accepted"}
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=502, detail="Waitlist service unavailable") from exc
