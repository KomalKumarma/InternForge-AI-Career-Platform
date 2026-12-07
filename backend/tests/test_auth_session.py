import os
import sys
from datetime import datetime, timedelta, timezone

import pytest
from fastapi.testclient import TestClient
from jose import jwt
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from app.database import Base, get_db
from app.config import settings
from app.main import app
from app.models.user import User


@pytest.fixture
def auth_client():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine, tables=[User.__table__])
    test_session = sessionmaker(bind=engine)

    def override_get_db():
        db = test_session()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    try:
        with TestClient(app) as client:
            yield client
    finally:
        app.dependency_overrides.pop(get_db, None)
        engine.dispose()


def test_documented_auth_alias_and_legacy_routes(auth_client):
    registration = auth_client.post(
        "/api/auth/register",
        json={
            "name": "Session Test",
            "email": "api.auth.test@example.com",
            "password": "Val1d!PassWord",
        },
    )
    assert registration.status_code == 200

    login = auth_client.post(
        "/api/auth/login",
        data={
            "username": "api.auth.test@example.com",
            "password": "Val1d!PassWord",
        },
    )
    assert login.status_code == 200
    token = login.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    current_user = auth_client.get("/api/auth/me", headers=headers)
    assert current_user.status_code == 200
    assert current_user.json()["email"] == "api.auth.test@example.com"

    legacy_route = auth_client.get("/auth/me", headers=headers)
    assert legacy_route.status_code == 200


def test_invalid_bearer_token_is_rejected(auth_client):
    response = auth_client.get(
        "/api/auth/me",
        headers={"Authorization": "Bearer invalid-token"},
    )

    assert response.status_code == 401


def test_expired_bearer_token_is_rejected(auth_client):
    expired_token = jwt.encode(
        {
            "sub": "1",
            "exp": datetime.now(timezone.utc) - timedelta(seconds=1),
        },
        settings.SECRET_KEY,
        algorithm="HS256",
    )
    response = auth_client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {expired_token}"},
    )

    assert response.status_code == 401
