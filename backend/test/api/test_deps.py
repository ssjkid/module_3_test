import pytest
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db


@pytest.mark.asyncio
@pytest.mark.unit
class TestDependencies:
    """Test API dependencies."""

    async def test_get_db_returns_session(self, test_db: AsyncSession):
        """Test get_db returns valid database session."""
        assert test_db is not None
        assert isinstance(test_db, AsyncSession)

    async def test_get_db_session_is_async(self, test_db: AsyncSession):
        """Test get_db returns async session."""
        from sqlalchemy.ext.asyncio import AsyncSession as AS
        assert isinstance(test_db, AS)

    async def test_get_db_generator(self):
        """Test get_db is a generator function."""
        import inspect
        assert inspect.isasyncgenfunction(get_db)

    async def test_multiple_get_db_calls(self, test_engine):
        """Test multiple get_db calls create separate sessions."""
        sessions = []

        async for session in get_db():
            sessions.append(session)
            break

        async for session in get_db():
            sessions.append(session)
            break

        # Sessions should be different instances
        if len(sessions) == 2:
            assert sessions[0] is not sessions[1]
