import pytest
from app.core.config import Settings, settings


@pytest.mark.unit
class TestSettings:
    """Test application settings."""

    def test_default_settings_exist(self):
        """Test default settings are properly initialized."""
        assert settings.APP_NAME is not None
        assert settings.APP_VERSION is not None
        assert settings.DEBUG is not None
        assert settings.ENVIRONMENT is not None

    def test_app_name(self):
        """Test application name is set correctly."""
        assert settings.APP_NAME == "방화벽 로그 모니터링 시스템"

    def test_app_version(self):
        """Test application version is set correctly."""
        assert settings.APP_VERSION == "1.0.0"

    def test_debug_mode(self):
        """Test debug mode setting."""
        assert isinstance(settings.DEBUG, bool)

    def test_environment(self):
        """Test environment setting."""
        assert settings.ENVIRONMENT in ["development", "production", "testing"]

    def test_host_settings(self):
        """Test host configuration."""
        assert settings.HOST is not None
        assert isinstance(settings.HOST, str)

    def test_port_settings(self):
        """Test port configuration."""
        assert settings.PORT is not None
        assert isinstance(settings.PORT, int)
        assert 0 < settings.PORT <= 65535

    def test_api_v1_prefix(self):
        """Test API v1 prefix."""
        assert settings.API_V1_STR == "/api/v1"

    def test_database_url(self):
        """Test database URL is configured."""
        assert settings.DATABASE_URL is not None
        assert "sqlite" in settings.DATABASE_URL.lower()

    def test_cors_origins(self):
        """Test CORS origins are configured."""
        assert settings.CORS_ORIGINS is not None
        assert isinstance(settings.CORS_ORIGINS, list)
        assert len(settings.CORS_ORIGINS) > 0

    def test_security_settings(self):
        """Test security settings exist."""
        assert settings.SECRET_KEY is not None
        assert settings.ALGORITHM is not None
        assert settings.ACCESS_TOKEN_EXPIRE_MINUTES > 0

    def test_settings_immutability(self):
        """Test that settings instance is accessible."""
        test_settings = Settings()
        assert test_settings.APP_NAME == settings.APP_NAME

    def test_cors_localhost_included(self):
        """Test localhost is in CORS origins."""
        localhost_origins = [
            origin for origin in settings.CORS_ORIGINS
            if "localhost" in origin or "127.0.0.1" in origin
        ]
        assert len(localhost_origins) > 0
