# Rust API Contract Foundation

This document defines the current transport contract before account, device, or vault APIs are introduced.

## Request identifiers

- Every request receives a server-generated UUID v4.
- The response includes the identifier in the `X-Request-ID` header.
- A client-supplied `X-Request-ID` is not trusted and is replaced.
- The identifier is for correlation only. It is not an authentication token, authorization input, or idempotency key.

## Versioned error envelope

Unknown paths, unsupported methods, and normalized request validation failures return JSON with this shape:

```json
{
  "api_version": "v1",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The JSON request body is invalid",
    "request_id": "server-generated-uuid"
  }
}
```

Defined error responses:

| HTTP status | Code | Meaning |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` | Request input failed validation, including malformed JSON, missing JSON body, or unsupported JSON content type |
| 404 | `NOT_FOUND` | No route matches the requested path |
| 405 | `METHOD_NOT_ALLOWED` | The route exists but does not support the HTTP method |
| 500 | `INTERNAL_ERROR` | An unexpected server-side failure occurred |

### JSON request boundary

Handlers that accept JSON must use the reusable `ApiJson<T>` extractor from `apps/api/src/extractors.rs`, rather than Axum's bare `Json<T>` extractor.

- Malformed JSON syntax, valid JSON that cannot deserialize into the expected type, an empty JSON body, and a missing or unsupported JSON content type are normalized to HTTP 400 / `VALIDATION_ERROR`.
- The response uses a static generic message. It does not echo submitted JSON, parser details, field values, or internal type names.
- Body buffering failures and unknown extractor rejection variants are normalized to a generic HTTP 500 / `INTERNAL_ERROR`.
- The request ID assigned by middleware is preserved in the JSON error envelope and the `X-Request-ID` response header.

The reusable `ApiError` module maps validation failures to safe 400 responses and internal failures to generic 500 responses. Validation messages must be static, reviewed strings; never interpolate submitted values. Internal errors intentionally discard implementation details. Request-ID assignment is isolated in a dedicated middleware module.

The `api_version` field versions this envelope. Future product endpoints will be introduced under `/api/v1`; health probes remain infrastructure endpoints outside that namespace.

## Startup configuration

| Variable | Required | Default | Validation |
| --- | --- | --- | --- |
| `DATABASE_URL` | Yes | — | PostgreSQL or PostgreSQL-compatible URL with a host and database name |
| `PORT` | No | `3001` | Integer in the inclusive range 1–65535 |
| `RUST_LOG` | No | `info` | Must parse as a tracing-subscriber EnvFilter |

Invalid configuration stops startup with a concise error. Configuration values, especially the database URL, are not included in validation errors.

The PostgreSQL pool currently has a maximum of 10 connections and a 5-second acquire timeout.

## Current endpoints

- `GET /health/live` — process liveness; independent of database availability.
- `GET /health/ready` — database readiness; returns 503 when a connection cannot be acquired.

The JSON extractor is exercised through an isolated test route only. No account, authentication, device, vault, credential, sync, recovery, or autofill endpoints are defined by this contract.
