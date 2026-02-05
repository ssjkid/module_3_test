import pytest
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text

from app.core.database import (
    engine,
    AsyncSessionLocal,
    Base,
    get_db,
    init_db,
    close_db,
)


@pytest.mark.asyncio
@pytest.mark.integration
class TestDatabase:
    """Test database configuration and connections."""

    async def test_engine_exists(self):
        """Test database engine is created."""
        assert engine is not None

    async def test_session_factory_exists(self):
        """Test session factory is created."""
        assert AsyncSessionLocal is not None

    async def test_base_exists(self):
        """Test declarative base is created."""
        assert Base is not None

    async def test_get_db_yields_session(self, test_db: AsyncSession):
        """Test get_db dependency yields valid session."""
        assert test_db is not None
        assert isinstance(test_db, AsyncSession)

    async def test_database_connection(self, test_db: AsyncSession):
        """Test database connection works."""
        result = await test_db.execute(text("SELECT 1"))
        value = result.scalar()
        assert value == 1

    async def test_session_transaction(self, test_db: AsyncSession):
        """Test session can perform transactions."""
        # Create a simple test table
        await test_db.execute(
            text("CREATE TABLE IF NOT EXISTS test_table (id INTEGER PRIMARY KEY, name TEXT)")
        )
        await test_db.commit()

        # Insert data
        await test_db.execute(
            text("INSERT INTO test_table (name) VALUES (:name)"),
            {"name": "test"}
        )
        await test_db.commit()

        # Query data
        result = await test_db.execute(text("SELECT name FROM test_table WHERE name = :name"), {"name": "test"})
        value = result.scalar()
        assert value == "test"

    async def test_session_rollback(self, test_db: AsyncSession):
        """Test session rollback works."""
        # Create a test table
        await test_db.execute(
            text("CREATE TABLE IF NOT EXISTS rollback_test (id INTEGER PRIMARY KEY, value TEXT)")
        )
        await test_db.commit()

        # Insert data but rollback
        await test_db.execute(
            text("INSERT INTO rollback_test (value) VALUES (:value)"),
            {"value": "should_rollback"}
        )
        await test_db.rollback()

        # Verify data was not inserted
        result = await test_db.execute(
            text("SELECT COUNT(*) FROM rollback_test WHERE value = :value"),
            {"value": "should_rollback"}
        )
        count = result.scalar()
        assert count == 0

    async def test_multiple_queries(self, test_db: AsyncSession):
        """Test multiple queries in same session."""
        queries = [
            "SELECT 1 as num",
            "SELECT 2 as num",
            "SELECT 3 as num",
        ]

        for i, query in enumerate(queries, 1):
            result = await test_db.execute(text(query))
            value = result.scalar()
            assert value == i

    async def test_session_isolation(self, test_engine):
        """Test sessions are isolated."""
        async_session = AsyncSessionLocal

        # Create two separate sessions
        async with async_session() as session1:
            async with async_session() as session2:
                assert session1 is not session2
