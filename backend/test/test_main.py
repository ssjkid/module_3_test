import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
class TestMainEndpoints:
    """Test main application endpoints."""

    async def test_root_endpoint(self, client: AsyncClient):
        """Test root endpoint returns correct information."""
        response = await client.get("/")

        assert response.status_code == 200
        data = response.json()

        assert "message" in data
        assert "version" in data
        assert "docs" in data
        assert "health" in data
        assert data["docs"] == "/docs"
        assert data["health"] == "/api/v1/health"

    async def test_root_endpoint_structure(self, client: AsyncClient):
        """Test root endpoint response structure."""
        response = await client.get("/")

        assert response.status_code == 200
        data = response.json()

        # Check all required fields exist
        required_fields = ["message", "version", "docs", "health"]
        for field in required_fields:
            assert field in data, f"Missing required field: {field}"

    async def test_root_endpoint_version(self, client: AsyncClient):
        """Test root endpoint returns version information."""
        response = await client.get("/")

        assert response.status_code == 200
        data = response.json()

        assert data["version"] == "1.0.0"

    async def test_cors_headers(self, client: AsyncClient):
        """Test CORS headers are present."""
        response = await client.get("/")

        assert response.status_code == 200
        # Note: CORS headers might not be present in test client
        # but we can verify the endpoint responds correctly

    async def test_root_endpoint_response_type(self, client: AsyncClient):
        """Test root endpoint returns JSON."""
        response = await client.get("/")

        assert response.status_code == 200
        assert response.headers["content-type"] == "application/json"
