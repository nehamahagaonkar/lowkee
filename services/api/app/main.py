import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routers.waitlist import router as waitlist_router

settings = get_settings()
logger = logging.getLogger(__name__)

app = FastAPI(title="Lowkee API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

def check_supabase() -> bool:
    if not settings.supabase_url or not settings.supabase_service_role_key:
        return False
    try:
        from supabase import ClientOptions, create_client

        supabase = create_client(
            settings.supabase_url,
            settings.supabase_service_role_key,
            options=ClientOptions(postgrest_client_timeout=3),
        )
        supabase.table("waitlist").select("email").limit(1).execute()
        return True
    except Exception:
        logger.exception("Error occurred while checking Supabase")
        return False

@app.get("/health")
def health():
    ok = check_supabase()
    return {
        "status": "ok" if ok else "degraded",
        "service": "lowkee-api",
        "dependencies": {"supabase": "ok" if ok else "unavailable"},
    }


app.include_router(waitlist_router)
