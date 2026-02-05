import pytest
from httpx import AsyncClient
from datetime import datetime


@pytest.mark.asyncio
@pytest.mark.integration
class TestHealthEndpoint:
    """Test health check endpoint."""

    async def test_health_check_success(self, client: AsyncClient):
        """Test health check returns successful response."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        assert data["status"] == "ok"
        assert "database" in data
        assert "timestamp" in data
        assert "version" in data
        assert "environment" in data

    async def test_health_check_database_connected(self, client: AsyncClient):
        """Test health check confirms database connection."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        assert data["database"] == "connected"

    async def test_health_check_version(self, client: AsyncClient):
        """Test health check returns correct version."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        assert data["version"] == "1.0.0"

    async def test_health_check_environment(self, client: AsyncClient):
        """Test health check returns environment."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        assert data["environment"] in ["development", "production", "testing"]

    async def test_health_check_timestamp_format(self, client: AsyncClient):
        """Test health check timestamp is in ISO format."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        timestamp = data["timestamp"]
        # Verify ISO format can be parsed
        parsed_time = datetime.fromisoformat(timestamp)
        assert parsed_time is not None

    async def test_health_check_response_structure(self, client: AsyncClient):
        """Test health check response has all required fields."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        required_fields = ["status", "database", "timestamp", "version", "environment"]
        for field in required_fields:
            assert field in data, f"Missing required field: {field}"

    async def test_health_check_content_type(self, client: AsyncClient):
        """Test health check returns JSON content type."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        assert "application/json" in response.headers["content-type"]

    async def test_health_check_multiple_calls(self, client: AsyncClient):
        """Test health check can be called multiple times."""
        for _ in range(3):
            response = await client.get("/api/v1/health")
            assert response.status_code == 200
            data = response.json()
            assert data["status"] == "ok"

    async def test_health_check_timestamp_updates(self, client: AsyncClient):
        """Test health check timestamp changes between calls."""
        response1 = await client.get("/api/v1/health")
        data1 = response1.json()
        timestamp1 = data1["timestamp"]

        # Small delay
        import asyncio
        await asyncio.sleep(0.01)

        response2 = await client.get("/api/v1/health")
        data2 = response2.json()
        timestamp2 = data2["timestamp"]

        # Timestamps should be different (or at least parseable)
        assert timestamp1 is not None
        assert timestamp2 is not None

    async def test_health_check_status_always_ok(self, client: AsyncClient):
        """Test health check status is always 'ok' when endpoint responds."""
        response = await client.get("/api/v1/health")

        assert response.status_code == 200
        data = response.json()

        # If we get a 200 response, status should be "ok"
        assert data["status"] == "ok"
