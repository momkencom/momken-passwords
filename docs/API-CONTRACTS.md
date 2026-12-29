# Rust API Contract Foundation

This document defines the current transport contract before account, device, or vault APIs are introduced.

## Request identifiers

- Every request receives a server-generated UUID v4.
- The response includes the identifier in the `X-Request-ID` header.
- A client-supplied `X-Request-ID` is not trusted and is replaced.
- The identifier is for correlation only. It is not an authentication token, authorization input, or idempotency key.

## Versioned error envelope

Unknown paths and unsupported methods return JSON with this shape:

```json
{
  "api_version": "v1",
  "error": {
    "code": "NOT_FOUND",
    "message": "The requested resource was not found",
    "request_id": "server-generated-uuid"
  }
}
```

Defined error responses:

| HTTP status | Code | Meaning |
| --- | --- | --- |
| 400 | `VALIDATION_ERROR` | Request input failed validation |
| 404 | `NOT_FOUND` | No route matches the requested path |
| 405 | `METHOD_NOT_ALLOWED` | The route exists but does not support the HTTP method |
| 500 | `INTERNAL_ERROR` | An unexpected server-side failure occurred |

The reusable `ApiError` module maps validation failures to a safe 400 response and internal failures to a generic 500 response. Validation messages must be static, reviewed strings; never interpolate submitted values. Internal errors intentionally discard implementation details. Request-ID assignment is isolated in a dedicated middleware module.

The `request_id` in the body matches `X-Request-ID`. Messages are safe, generic descriptions and must not include database URLs, credentials, stack traces, or internal implementation details.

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

No account, authentication, device, vault, credential, sync, recovery, or autofill endpoints are defined by this contract.
