from fastapi.testclient import TestClient

from app import main 
from app.main import app


def test_health(monkeypatch):
    monkeypatch.setattr(main, "check_supabase", lambda: True)
    client = TestClient(app)
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {
                                "status": "ok",
                                "service":"lowkee-api",
                                "dependencies": {"supabase": "ok"}
                              }

    
def test_health_supabase_down(monkeypatch):
    monkeypatch.setattr(main, "check_supabase", lambda: False)
    response = TestClient(app).get("/health")
    assert response.json()["dependencies"] == {"supabase": "unavailable"}