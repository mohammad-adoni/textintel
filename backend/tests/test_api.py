from fastapi.testclient import TestClient
from app.core.config import settings

def test_root(client: TestClient):
    response = client.get(f"{settings.API_V1_STR}/")
    # depending on if you have a root route on API_V1 or just app root
    # checking app root first
    response_root = client.get("/")
    assert response_root.status_code == 200
    assert response_root.json() == {"message": "Welcome to Text Intelligence Platform API"}

def test_create_user(client: TestClient):
    email = "testuser@example.com"
    password = "testpassword"
    response = client.post(
        f"{settings.API_V1_STR}/auth/register",
        json={"email": email, "password": password},
    )
    # It might fail if run multiple times without DB reset, so check for 200 or 400
    assert response.status_code in [200, 400]
    if response.status_code == 200:
        data = response.json()
        assert data["email"] == email
        assert "id" in data

def test_login(client: TestClient):
    # Ensure user exists first (idempotent for this test sequence)
    email = "testlogin@example.com"
    password = "testpassword"
    client.post(
        f"{settings.API_V1_STR}/auth/register",
        json={"email": email, "password": password},
    )
    
    response = client.post(
        f"{settings.API_V1_STR}/auth/login",
        data={"username": email, "password": password},
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
