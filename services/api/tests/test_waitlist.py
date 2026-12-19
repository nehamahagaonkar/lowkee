from fastapi.testclient import TestClient

from app.main import app


def test_waitlist_rejects_invalid_email():
    client = TestClient(app)
    response = client.post("/waitlist", json={"email": "not-an-email"})
    assert response.status_code == 422
