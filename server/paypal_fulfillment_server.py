"""
INVAXIOM / BRAD-CORE OS — PayPal Business Checkout, Server-Side Verification & Frozen Artifact Fulfillment Server

Security guarantees:
- Zero hardcoded credentials or secrets; all secrets are read from environment variables.
- Server-authoritative catalog pricing in USD (never trusts client-supplied amounts).
- Never treats a browser redirect or client callback as proof of payment:
  orders are fulfilled ONLY after server-side PayPal Orders v2 capture verification
  (status == COMPLETED, exact currency & amount match) or cryptographically verified
  PayPal Webhooks via PayPal's /v1/notifications/verify-webhook-signature API.
- Frozen release artifacts are served ONLY after verifying their live SHA-256 hash
  against the configured immutable release manifest. Never modifies or substitutes
  release packages, and never exposes signing keys or restricted defense components.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Callable, Dict, Optional, Tuple


@dataclass(frozen=True)
class ProductOffer:
    sku: str
    name: str
    amount_usd: str
    duration_days: int
    seats: int
    platform: str
    edition_label: str
    artifact_key: str


# Authoritative server-side catalog — frontend prices are display only.
PRODUCT_CATALOG: Dict[str, ProductOffer] = {
    "founding-beta-90d": ProductOffer(
        sku="founding-beta-90d",
        name="INVAXIOM Founding Beta License (Full Ecosystem — 90 Days)",
        amount_usd="2500.00",
        duration_days=90,
        seats=15,
        platform="Windows 10/11 x64",
        edition_label="Founding Beta · OS v3.6.5 + Guardian v1.4.2",
        artifact_key="invaxiom_founding_beta_bundle",
    ),
    "guardian-team-pilot-30d": ProductOffer(
        sku="guardian-team-pilot-30d",
        name="INVAXIOM Guardian v1.4.2 Engineering Team Pilot (15 Seats · 30 Days)",
        amount_usd="1500.00",
        duration_days=30,
        seats=15,
        platform="Windows 10/11 x64",
        edition_label="Guardian v1.4.2 Team Pilot",
        artifact_key="guardian_v1_4_2_win64",
    ),
    "guardian-commercial": ProductOffer(
        sku="guardian-commercial",
        name="INVAXIOM Guardian Commercial Early Access",
        amount_usd="499.00",
        duration_days=365,
        seats=5,
        platform="Windows 10/11 x64",
        edition_label="Guardian Commercial Early Access",
        artifact_key="guardian_v1_4_2_win64",
    ),
    "guardian-founders-pro": ProductOffer(
        sku="guardian-founders-pro",
        name="INVAXIOM Guardian Founders Pro Early Access",
        amount_usd="29.00",
        duration_days=365,
        seats=1,
        platform="Windows 10/11 x64",
        edition_label="Guardian Founders Pro",
        artifact_key="guardian_v1_4_2_win64",
    ),
}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


class PayPalClient:
    """Minimal zero-dependency PayPal Business REST API v2 client."""

    def __init__(
        self,
        client_id: str,
        client_secret: str,
        env: str = "sandbox",
        webhook_id: str = "",
        http_opener: Optional[Callable[..., Any]] = None,
    ) -> None:
        self.client_id = client_id.strip()
        self.client_secret = client_secret.strip()
        self.env = "live" if env.lower() == "live" else "sandbox"
        self.webhook_id = webhook_id.strip()
        self.base_url = (
            "https://api-m.paypal.com"
            if self.env == "live"
            else "https://api-m.sandbox.paypal.com"
        )
        self._opener = http_opener or urllib.request.urlopen
        self._token: Optional[str] = None
        self._token_expires_at: float = 0.0

    @property
    def configured(self) -> bool:
        return bool(self.client_id and self.client_secret)

    def _get_access_token(self) -> str:
        if not self.configured:
            raise RuntimeError("PayPal Business credentials are not configured.")
        now = time.time()
        if self._token and now < self._token_expires_at - 30:
            return self._token
        creds = base64.b64encode(
            f"{self.client_id}:{self.client_secret}".encode("utf-8")
        ).decode("ascii")
        req = urllib.request.Request(
            f"{self.base_url}/v1/oauth2/token",
            data=b"grant_type=client_credentials",
            headers={
                "Authorization": f"Basic {creds}",
                "Content-Type": "application/x-www-form-urlencoded",
            },
            method="POST",
        )
        with self._opener(req, timeout=15) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
        self._token = payload["access_token"]
        self._token_expires_at = now + int(payload.get("expires_in", 300))
        return self._token

    def _api_request(self, method: str, path: str, body: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        token = self._get_access_token()
        data = json.dumps(body).encode("utf-8") if body is not None else None
        headers = {
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        req = urllib.request.Request(
            f"{self.base_url}{path}",
            data=data,
            headers=headers,
            method=method,
        )
        with self._opener(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw) if raw else {}

    def create_order(self, offer: ProductOffer, return_url: str, cancel_url: str, custom_id: str) -> Dict[str, Any]:
        body = {
            "intent": "CAPTURE",
            "purchase_units": [
                {
                    "reference_id": offer.sku,
                    "custom_id": custom_id,
                    "description": offer.name[:127],
                    "amount": {
                        "currency_code": "USD",
                        "value": offer.amount_usd,
                    },
                }
            ],
            "application_context": {
                "brand_name": "INVAXIOM / BRAD-CORE OS",
                "shipping_preference": "NO_SHIPPING",
                "user_action": "PAY_NOW",
                "return_url": return_url,
                "cancel_url": cancel_url,
            },
        }
        return self._api_request("POST", "/v2/checkout/orders", body)

    def capture_order(self, paypal_order_id: str) -> Dict[str, Any]:
        safe_id = urllib.parse.quote(paypal_order_id, safe="")
        return self._api_request("POST", f"/v2/checkout/orders/{safe_id}/capture", {})

    def verify_webhook_signature(self, headers: Dict[str, str], webhook_event: Dict[str, Any]) -> bool:
        if not self.webhook_id:
            return False
        norm = {k.lower(): v for k, v in headers.items()}
        required = [
            "paypal-auth-algo",
            "paypal-cert-url",
            "paypal-transmission-id",
            "paypal-transmission-sig",
            "paypal-transmission-time",
        ]
        if any(not norm.get(h) for h in required):
            return False
        body = {
            "auth_algo": norm["paypal-auth-algo"],
            "cert_url": norm["paypal-cert-url"],
            "transmission_id": norm["paypal-transmission-id"],
            "transmission_sig": norm["paypal-transmission-sig"],
            "transmission_time": norm["paypal-transmission-time"],
            "webhook_id": self.webhook_id,
            "webhook_event": webhook_event,
        }
        result = self._api_request("POST", "/v1/notifications/verify-webhook-signature", body)
        return result.get("verification_status") == "SUCCESS"


class FulfillmentService:
    """Order ledger, payment verification, receipt issuance, and frozen-artifact integrity checks."""

    def __init__(
        self,
        db_path: Path,
        signing_key: str,
        paypal: PayPalClient,
        manifest_path: Optional[Path] = None,
        token_ttl_seconds: int = 86400,
    ) -> None:
        if not signing_key or len(signing_key) < 16:
            raise ValueError("FULFILLMENT_SIGNING_KEY must be set to at least 16 characters.")
        self.db_path = db_path
        self.signing_key = signing_key.encode("utf-8")
        self.paypal = paypal
        self.manifest_path = manifest_path
        self.token_ttl_seconds = token_ttl_seconds
        self._init_db()

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self) -> None:
        with self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS orders (
                    order_ref TEXT PRIMARY KEY,
                    sku TEXT NOT NULL,
                    expected_amount_usd TEXT NOT NULL,
                    customer_email TEXT NOT NULL,
                    organization TEXT NOT NULL,
                    terms_accepted_at TEXT NOT NULL,
                    paypal_order_id TEXT UNIQUE,
                    paypal_capture_id TEXT UNIQUE,
                    status TEXT NOT NULL,
                    receipt_number TEXT UNIQUE,
                    fulfillment_token TEXT UNIQUE,
                    token_expires_at INTEGER,
                    created_at INTEGER NOT NULL,
                    verified_at INTEGER
                );
                CREATE TABLE IF NOT EXISTS funnel_events (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    event_name TEXT NOT NULL,
                    path TEXT NOT NULL,
                    label TEXT,
                    tier TEXT,
                    scene TEXT,
                    created_at INTEGER NOT NULL
                );
                """
            )

    def load_manifest(self) -> Dict[str, Any]:
        if not self.manifest_path or not self.manifest_path.exists():
            return {}
        return json.loads(self.manifest_path.read_text(encoding="utf-8"))

    def create_checkout(
        self,
        sku: str,
        customer_email: str,
        organization: str,
        terms_accepted: bool,
        return_url: str,
        cancel_url: str,
    ) -> Tuple[int, Dict[str, Any]]:
        offer = PRODUCT_CATALOG.get(sku)
        if not offer:
            return HTTPStatus.BAD_REQUEST, {"error": "unknown_sku"}
        if not terms_accepted:
            return HTTPStatus.BAD_REQUEST, {"error": "license_terms_required"}
        email = customer_email.strip()
        if "@" not in email or len(email) > 160:
            return HTTPStatus.BAD_REQUEST, {"error": "valid_email_required"}
        if not self.paypal.configured:
            return HTTPStatus.SERVICE_UNAVAILABLE, {
                "error": "paypal_not_configured",
                "message": "PayPal Business credentials are not yet configured on this server.",
            }

        order_ref = f"INVX-{time.strftime('%Y%m%d')}-{secrets.token_hex(4).upper()}"
        pp_order = self.paypal.create_order(offer, return_url, cancel_url, custom_id=order_ref)
        pp_order_id = pp_order.get("id")
        if not pp_order_id:
            return HTTPStatus.BAD_GATEWAY, {"error": "paypal_order_creation_failed"}

        approve_url = next(
            (link["href"] for link in pp_order.get("links", []) if link.get("rel") == "approve"),
            "",
        )
        now = int(time.time())
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO orders (
                    order_ref, sku, expected_amount_usd, customer_email, organization,
                    terms_accepted_at, paypal_order_id, status, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    order_ref,
                    offer.sku,
                    offer.amount_usd,
                    email,
                    organization.strip()[:120],
                    time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(now)),
                    pp_order_id,
                    "CREATED",
                    now,
                ),
            )
        return HTTPStatus.OK, {
            "order_ref": order_ref,
            "paypal_order_id": pp_order_id,
            "approve_url": approve_url,
            "amount_usd": offer.amount_usd,
            "sku": offer.sku,
        }

    def capture_and_verify_order(self, paypal_order_id: str) -> Tuple[int, Dict[str, Any]]:
        if not paypal_order_id:
            return HTTPStatus.BAD_REQUEST, {"error": "missing_paypal_order_id"}

        with self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM orders WHERE paypal_order_id = ?", (paypal_order_id,)
            ).fetchone()
        if not row:
            return HTTPStatus.NOT_FOUND, {"error": "unknown_order"}

        # Idempotent return if already verified
        if row["status"] == "VERIFIED" and row["fulfillment_token"]:
            return HTTPStatus.OK, self._build_receipt_response(row)

        capture = self.paypal.capture_order(paypal_order_id)
        if capture.get("status") != "COMPLETED":
            return HTTPStatus.PAYMENT_REQUIRED, {
                "error": "payment_not_completed",
                "paypal_status": capture.get("status", "UNKNOWN"),
            }

        # Verify captured amount & currency strictly against server-side expected amount
        units = capture.get("purchase_units") or []
        captures = (units[0].get("payments", {}).get("captures") or []) if units else []
        if not captures:
            return HTTPStatus.PAYMENT_REQUIRED, {"error": "missing_capture_record"}

        cap = captures[0]
        cap_status = cap.get("status")
        cap_amount = cap.get("amount", {}).get("value")
        cap_currency = cap.get("amount", {}).get("currency_code")
        cap_id = cap.get("id")

        if cap_status != "COMPLETED" or cap_currency != "USD" or cap_amount != row["expected_amount_usd"]:
            return HTTPStatus.CONFLICT, {
                "error": "payment_verification_mismatch",
                "expected_usd": row["expected_amount_usd"],
                "captured_usd": cap_amount,
                "currency": cap_currency,
            }

        now = int(time.time())
        receipt_number = f"RCPT-{row['order_ref']}"
        token = self._sign_fulfillment_token(row["order_ref"], cap_id, now + self.token_ttl_seconds)

        with self._connect() as conn:
            conn.execute(
                """
                UPDATE orders
                SET paypal_capture_id = ?, status = 'VERIFIED', receipt_number = ?,
                    fulfillment_token = ?, token_expires_at = ?, verified_at = ?
                WHERE paypal_order_id = ?
                """,
                (cap_id, receipt_number, token, now + self.token_ttl_seconds, now, paypal_order_id),
            )
            updated = conn.execute(
                "SELECT * FROM orders WHERE paypal_order_id = ?", (paypal_order_id,)
            ).fetchone()

        return HTTPStatus.OK, self._build_receipt_response(updated)

    def handle_webhook(self, headers: Dict[str, str], event: Dict[str, Any]) -> Tuple[int, Dict[str, Any]]:
        if not self.paypal.verify_webhook_signature(headers, event):
            return HTTPStatus.UNAUTHORIZED, {"error": "invalid_webhook_signature"}

        event_type = event.get("event_type", "")
        resource = event.get("resource", {})
        if event_type in ("PAYMENT.CAPTURE.REFUNDED", "PAYMENT.CAPTURE.REVERSED"):
            capture_id = resource.get("id") or ""
            with self._connect() as conn:
                conn.execute(
                    "UPDATE orders SET status = 'REFUNDED', fulfillment_token = NULL WHERE paypal_capture_id = ?",
                    (capture_id,),
                )
            return HTTPStatus.OK, {"handled": event_type, "status": "REFUNDED"}

        return HTTPStatus.OK, {"handled": event_type}

    def get_fulfillment_status(self, token: str) -> Tuple[int, Dict[str, Any]]:
        row, err = self._lookup_valid_token(token)
        if err:
            return err
        return HTTPStatus.OK, self._build_receipt_response(row)

    def resolve_verified_artifact(self, token: str) -> Tuple[int, Dict[str, Any], Optional[Path]]:
        row, err = self._lookup_valid_token(token)
        if err:
            return err[0], err[1], None

        offer = PRODUCT_CATALOG[row["sku"]]
        manifest = self.load_manifest()
        entry = manifest.get("artifacts", {}).get(offer.artifact_key)
        if not entry:
            return (
                HTTPStatus.SERVICE_UNAVAILABLE,
                {
                    "error": "frozen_artifact_not_staged",
                    "artifact_key": offer.artifact_key,
                    "message": "Frozen release artifact is not staged in the manifest yet.",
                },
                None,
            )

        artifact_path = Path(entry["path"]).resolve()
        expected_sha = str(entry["sha256"]).lower().strip()
        if not artifact_path.is_file():
            return HTTPStatus.NOT_FOUND, {"error": "artifact_file_missing"}, None

        # Fail closed if the frozen artifact hash does not match the approved manifest
        actual_sha = sha256_file(artifact_path)
        if not hmac.compare_digest(actual_sha, expected_sha):
            return (
                HTTPStatus.CONFLICT,
                {
                    "error": "artifact_integrity_mismatch",
                    "expected_sha256": expected_sha,
                    "actual_sha256": actual_sha,
                },
                None,
            )

        return (
            HTTPStatus.OK,
            {
                "filename": entry.get("filename", artifact_path.name),
                "sha256": actual_sha,
                "version": entry.get("version", ""),
            },
            artifact_path,
        )

    def record_event(self, payload: Dict[str, Any]) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO funnel_events (event_name, path, label, tier, scene, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    str(payload.get("event", "unknown"))[:64],
                    str(payload.get("path", "/"))[:128],
                    str(payload.get("label", ""))[:96],
                    str(payload.get("tier", ""))[:48],
                    str(payload.get("scene", ""))[:48],
                    int(time.time()),
                ),
            )

    def _sign_fulfillment_token(self, order_ref: str, capture_id: str, expires_at: int) -> str:
        msg = f"{order_ref}|{capture_id}|{expires_at}".encode("utf-8")
        sig = hmac.new(self.signing_key, msg, hashlib.sha256).hexdigest()
        return f"{order_ref}.{expires_at}.{sig}"

    def _lookup_valid_token(self, token: str) -> Tuple[Optional[sqlite3.Row], Optional[Tuple[int, Dict[str, Any]]]]:
        if not token or token.count(".") != 2:
            return None, (HTTPStatus.UNAUTHORIZED, {"error": "invalid_token"})
        order_ref, exp_str, sig = token.split(".", 2)
        try:
            expires_at = int(exp_str)
        except ValueError:
            return None, (HTTPStatus.UNAUTHORIZED, {"error": "invalid_token"})
        if int(time.time()) > expires_at:
            return None, (HTTPStatus.GONE, {"error": "token_expired"})

        with self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM orders WHERE order_ref = ?", (order_ref,)
            ).fetchone()
        if not row or row["status"] != "VERIFIED" or not row["paypal_capture_id"]:
            return None, (HTTPStatus.UNAUTHORIZED, {"error": "unverified_order"})

        expected = self._sign_fulfillment_token(order_ref, row["paypal_capture_id"], expires_at)
        if not hmac.compare_digest(token, expected):
            return None, (HTTPStatus.UNAUTHORIZED, {"error": "invalid_signature"})
        return row, None

    def _build_receipt_response(self, row: sqlite3.Row) -> Dict[str, Any]:
        offer = PRODUCT_CATALOG[row["sku"]]
        manifest = self.load_manifest()
        artifact = manifest.get("artifacts", {}).get(offer.artifact_key, {})
        return {
            "verified": True,
            "order_ref": row["order_ref"],
            "receipt_number": row["receipt_number"],
            "paypal_order_id": row["paypal_order_id"],
            "paypal_capture_id": row["paypal_capture_id"],
            "sku": offer.sku,
            "product_name": offer.name,
            "edition_label": offer.edition_label,
            "amount_usd": row["expected_amount_usd"],
            "currency": "USD",
            "duration_days": offer.duration_days,
            "seats": offer.seats,
            "platform": offer.platform,
            "fulfillment_token": row["fulfillment_token"],
            "artifact_sha256": artifact.get("sha256", "pending_manifest_staging"),
            "artifact_filename": artifact.get("filename", ""),
            "download_url": f"/api/fulfillment/download?token={urllib.parse.quote(row['fulfillment_token'] or '')}",
            "license_delivery_note": (
                "Your offline Ed25519 license token is issued separately through the founder signing ceremony "
                "after payment verification and delivered securely to your registered email address."
            ),
            "support_email": "bholmes@bradcoreos.com",
        }


def make_handler(service: FulfillmentService, allowed_origin: str = "") -> type[BaseHTTPRequestHandler]:
    class Handler(BaseHTTPRequestHandler):
        def _send_json(self, status: int, body: Dict[str, Any]) -> None:
            raw = json.dumps(body).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            if allowed_origin:
                self.send_header("Access-Control-Allow-Origin", allowed_origin)
                self.send_header("Access-Control-Allow-Headers", "Content-Type")
                self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.end_headers()
            self.wfile.write(raw)

        def _read_json(self) -> Dict[str, Any]:
            length = min(int(self.headers.get("Content-Length", "0") or 0), 65536)
            if length <= 0:
                return {}
            return json.loads(self.rfile.read(length).decode("utf-8"))

        def do_OPTIONS(self) -> None:
            self._send_json(HTTPStatus.NO_CONTENT, {})

        def do_GET(self) -> None:
            parsed = urllib.parse.urlparse(self.path)
            qs = urllib.parse.parse_qs(parsed.query)
            if parsed.path == "/api/paypal/config":
                self._send_json(
                    HTTPStatus.OK,
                    {
                        "paypal_ready": service.paypal.configured,
                        "env": service.paypal.env,
                        "client_id": service.paypal.client_id if service.paypal.configured else "",
                        "catalog": {
                            sku: {
                                "name": o.name,
                                "amount_usd": o.amount_usd,
                                "duration_days": o.duration_days,
                                "seats": o.seats,
                                "platform": o.platform,
                            }
                            for sku, o in PRODUCT_CATALOG.items()
                        },
                    },
                )
                return
            if parsed.path == "/api/fulfillment/status":
                token = (qs.get("token") or [""])[0]
                code, body = service.get_fulfillment_status(token)
                self._send_json(code, body)
                return
            if parsed.path == "/api/fulfillment/download":
                token = (qs.get("token") or [""])[0]
                code, meta, path = service.resolve_verified_artifact(token)
                if code != HTTPStatus.OK or path is None:
                    self._send_json(code, meta)
                    return
                data = path.read_bytes()
                self.send_response(HTTPStatus.OK)
                self.send_header("Content-Type", "application/octet-stream")
                self.send_header("Content-Disposition", f'attachment; filename="{meta["filename"]}"')
                self.send_header("X-INVAXIOM-SHA256", meta["sha256"])
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(data)
                return
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "not_found"})

        def do_POST(self) -> None:
            parsed = urllib.parse.urlparse(self.path)
            try:
                body = self._read_json()
            except Exception:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": "invalid_json"})
                return

            if parsed.path == "/api/paypal/create-order":
                code, res = service.create_checkout(
                    sku=str(body.get("sku", "")),
                    customer_email=str(body.get("email", "")),
                    organization=str(body.get("organization", "")),
                    terms_accepted=bool(body.get("terms_accepted")),
                    return_url=str(body.get("return_url", "https://bradcoreos.com/beta/onboarding.html")),
                    cancel_url=str(body.get("cancel_url", "https://bradcoreos.com/beta/")),
                )
                self._send_json(code, res)
                return
            if parsed.path == "/api/paypal/capture-order":
                code, res = service.capture_and_verify_order(str(body.get("paypal_order_id", "")))
                self._send_json(code, res)
                return
            if parsed.path == "/api/paypal/webhook":
                code, res = service.handle_webhook(dict(self.headers.items()), body)
                self._send_json(code, res)
                return
            if parsed.path == "/api/analytics/event":
                service.record_event(body)
                self._send_json(HTTPStatus.ACCEPTED, {"ok": True})
                return
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "not_found"})

    return Handler


def main() -> None:
    host = os.environ.get("INVAXIOM_BIND_HOST", "127.0.0.1")
    port = int(os.environ.get("INVAXIOM_BIND_PORT", "8787"))
    db_path = Path(os.environ.get("INVAXIOM_ORDERS_DB", "./invaxiom_orders.sqlite3"))
    signing_key = os.environ.get("FULFILLMENT_SIGNING_KEY", "")
    manifest_env = os.environ.get("RELEASE_MANIFEST_PATH", "")
    allowed_origin = os.environ.get("INVAXIOM_CORS_ORIGIN", "https://bradcoreos.com")

    paypal = PayPalClient(
        client_id=os.environ.get("PAYPAL_CLIENT_ID", ""),
        client_secret=os.environ.get("PAYPAL_CLIENT_SECRET", ""),
        env=os.environ.get("PAYPAL_ENV", "sandbox"),
        webhook_id=os.environ.get("PAYPAL_WEBHOOK_ID", ""),
    )
    service = FulfillmentService(
        db_path=db_path,
        signing_key=signing_key,
        paypal=paypal,
        manifest_path=Path(manifest_env) if manifest_env else None,
    )
    server = ThreadingHTTPServer((host, port), make_handler(service, allowed_origin))
    print(f"INVAXIOM PayPal Fulfillment Server listening on http://{host}:{port} (paypal_env={paypal.env}, configured={paypal.configured})")
    server.serve_forever()


if __name__ == "__main__":
    main()
