# Backend Tests

This directory contains comprehensive tests for the FastAPI backend application.

## Prerequisites

- Python 3.9 or higher
- All dependencies from `requirements.txt`

## Installation

```bash
cd backend
python -m pip install -r requirements.txt
```

## Running Tests

### Run all tests
```bash
pytest
```

### Run with verbose output
```bash
pytest -v
```

### Run with coverage report
```bash
pytest --cov=app --cov-report=term-missing
pytest --cov=app --cov-report=html
```

### Run specific test file
```bash
pytest test/test_main.py
pytest test/core/test_security.py
```

### Run tests by marker
```bash
pytest -m unit              # Run only unit tests
pytest -m integration       # Run only integration tests
```

### Run specific test function
```bash
pytest test/test_main.py::TestMainEndpoints::test_root_endpoint
```

## Test Structure

- `test_main.py` - Main application endpoint tests
- `core/` - Core functionality tests
  - `test_config.py` - Configuration tests
  - `test_database.py` - Database tests
  - `test_security.py` - Security tests
- `api/` - API endpoint tests
  - `test_deps.py` - Dependency injection tests
  - `v1/endpoints/` - API v1 endpoint tests
    - `test_health.py` - Health check endpoint tests

## Test Categories

- **Unit Tests**: Fast tests that don't involve I/O
- **Integration Tests**: Tests that involve database or HTTP requests

## Coverage

After running tests with coverage, view the HTML report:

```bash
# Generate coverage report
pytest --cov=app --cov-report=html

# Open in browser (Windows)
start htmlcov/index.html
```

## Writing New Tests

1. Create test file with `test_` prefix
2. Use pytest fixtures from `conftest.py`
3. Mark tests appropriately (`@pytest.mark.unit` or `@pytest.mark.integration`)
4. Use `@pytest.mark.asyncio` for async tests

Example:
```python
import pytest
from httpx import AsyncClient

@pytest.mark.asyncio
@pytest.mark.integration
async def test_my_endpoint(client: AsyncClient):
    response = await client.get("/my-endpoint")
    assert response.status_code == 200
```

## Fixtures Available

- `test_engine` - Test database engine
- `test_db` - Test database session
- `client` - Test HTTP client with dependency overrides

## Continuous Integration

These tests are designed to run in CI/CD pipelines. Ensure pytest runs successfully before merging code.
