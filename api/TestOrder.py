import os
import requests
import jsonschema
import pytest

BASE_URL = os.getenv("API_BASE_URL", "https://api.nyxn.com")
TOKEN = os.getenv("OAUTH_TOKEN", "<token_oauth2>")

ORDER_RESPONSE_SCHEMA = {
    "type": "object",
    "required": ["id", "client_id", "status", "items"],
    "properties": {
        "id": {"type": "string"},
        "client_id": {"type": "string"},
        "status": {"type": "string"},
        "items": {
            "type": "array",
            "minItems": 1,
            "items": {
                "type": "object",
                "required": ["sku", "quantity"],
                "properties": {
                    "sku": {"type": "string"},
                    "quantity": {"type": "integer"},
                },
            },
        },
    },
}


@pytest.fixture
def order_payload():
    return {
        "client_id": "NYXN-2026",
        "items": [{"sku": "MCP-SERVER-CORE", "quantity": 2}],
    }


def test_create_corporate_order_returns_201_with_valid_schema(order_payload):
    headers = {
        "Authorization": f"Bearer {TOKEN}",
        "Content-Type": "application/json",
    }

    response = requests.post(
        f"{BASE_URL}/api/v1/orders",
        json=order_payload,
        headers=headers,
        timeout=10,
    )

    assert response.status_code == 201, (
        f"Se esperaba 201, se obtuvo {response.status_code}: {response.text}"
    )

    body = response.json()

    jsonschema.validate(instance=body, schema=ORDER_RESPONSE_SCHEMA)


    assert body["client_id"] == order_payload["client_id"]
    assert body["items"][0]["sku"] == "MCP-SERVER-CORE"
    assert body["items"][0]["quantity"] == 2