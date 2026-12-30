import hashlib
import io
import json
import tempfile
import unittest
from http import HTTPStatus
from pathlib import Path

from server.paypal_fulfillment_server import (
    FulfillmentService,
    PayPalClient,
    PRODUCT_CATALOG,
)


class FakeResponse:
    def __init__(self, payload: dict) -> None:
        self._data = json.dumps(payload).encode("utf-8")

    def read(self) -> bytes:
        return self._data

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        return False


class PayPalFulfillmentTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmpdir = tempfile.TemporaryDirectory()
        self.root = Path(self.tmpdir.name)
        self.db_path = self.root / "orders.sqlite3"
        self.artifact_file = self.root / "INVAXIOM-Founding-Beta-Win64-Package.zip"
        self.artifact_bytes = b"FROZEN-INVAXIOM-COMMERCIAL-ARCHIVE-BYTES"
        self.artifact_file.write_bytes(self.artifact_bytes)
        self.artifact_sha = hashlib.sha256(self.artifact_bytes).hexdigest()

        self.manifest_path = self.root / "release_manifest.json"
        self.manifest_path.write_text(
            json.dumps(
                {
                    "manifest_version": "1.0",
                    "artifacts": {
                        "invaxiom_founding_beta_bundle": {
                            "version": "OS v3.6.5 + Guardian v1.4.2",
                            "filename": self.artifact_file.name,
                            "path": str(self.artifact_file),
                            "sha256": self.artifact_sha,
                        }
                    },
                }
            ),
            encoding="utf-8",
        )

    def tearDown(self) -> None:
        self.tmpdir.cleanup()

    def _make_service(self, opener, webhook_id="WH-TEST-123"):
        client = PayPalClient(
            client_id="sb_client_id",
            client_secret="sb_client_secret",
            env="sandbox",
            webhook_id=webhook_id,
            http_opener=opener,
        )
        return FulfillmentService(
            db_path=self.db_path,
            signing_key="test_signing_key_at_least_32_bytes_long",
            paypal=client,
            manifest_path=self.manifest_path,
        )

    def test_requires_license_terms_and_valid_email(self) -> None:
        service = self._make_service(lambda req, timeout=15: FakeResponse({}))
        code, res = service.create_checkout(
            sku="founding-beta-90d",
            customer_email="buyer@example.com",
            organization="Acme Defense",
            terms_accepted=False,
            return_url="https://bradcoreos.com/beta/onboarding.html",
            cancel_url="https://bradcoreos.com/beta/",
        )
        self.assertEqual(code, HTTPStatus.BAD_REQUEST)
        self.assertEqual(res["error"], "license_terms_required")

    def test_unconfigured_paypal_never_simulates_payment(self) -> None:
        client = PayPalClient(client_id="", client_secret="")
        service = FulfillmentService(
            db_path=self.db_path,
            signing_key="test_signing_key_at_least_32_bytes_long",
            paypal=client,
            manifest_path=self.manifest_path,
        )
        code, res = service.create_checkout(
            sku="founding-beta-90d",
            customer_email="buyer@example.com",
            organization="Acme",
            terms_accepted=True,
            return_url="https://bradcoreos.com/beta/onboarding.html",
            cancel_url="https://bradcoreos.com/beta/",
        )
        self.assertEqual(code, HTTPStatus.SERVICE_UNAVAILABLE)
        self.assertEqual(res["error"], "paypal_not_configured")

    def test_verified_capture_issues_receipt_and_passes_sha256_integrity(self) -> None:
        def fake_paypal(req, timeout=15):
            url = req.full_url
            if url.endswith("/v1/oauth2/token"):
                return FakeResponse({"access_token": "tok_test", "expires_in": 600})
            if url.endswith("/v2/checkout/orders"):
                body = json.loads(req.data.decode("utf-8"))
                # Verify server enforces authoritative $2500.00 Founding Beta price
                self.assertEqual(body["purchase_units"][0]["amount"]["value"], "2500.00")
                return FakeResponse(
                    {
                        "id": "PP-ORDER-9001",
                        "links": [{"rel": "approve", "href": "https://www.sandbox.paypal.com/checkoutnow?token=PP-ORDER-9001"}],
                    }
                )
            if url.endswith("/v2/checkout/orders/PP-ORDER-9001/capture"):
                return FakeResponse(
                    {
                        "id": "PP-ORDER-9001",
                        "status": "COMPLETED",
                        "purchase_units": [
                            {
                                "payments": {
                                    "captures": [
                                        {
                                            "id": "CAP-777",
                                            "status": "COMPLETED",
                                            "amount": {"currency_code": "USD", "value": "2500.00"},
                                        }
                                    ]
                                }
                            }
                        ],
                    }
                )
            raise AssertionError(f"Unexpected URL: {url}")

        service = self._make_service(fake_paypal)
        code, order = service.create_checkout(
            sku="founding-beta-90d",
            customer_email="cto@example.com",
            organization="Vanguard Systems",
            terms_accepted=True,
            return_url="https://bradcoreos.com/beta/onboarding.html",
            cancel_url="https://bradcoreos.com/beta/",
        )
        self.assertEqual(code, HTTPStatus.OK)
        self.assertEqual(order["paypal_order_id"], "PP-ORDER-9001")

        # Capture & verify
        code, receipt = service.capture_and_verify_order("PP-ORDER-9001")
        self.assertEqual(code, HTTPStatus.OK)
        self.assertTrue(receipt["verified"])
        self.assertEqual(receipt["amount_usd"], "2500.00")
        self.assertEqual(receipt["artifact_sha256"], self.artifact_sha)

        # Valid token resolves verified frozen artifact
        dl_code, dl_meta, dl_path = service.resolve_verified_artifact(receipt["fulfillment_token"])
        self.assertEqual(dl_code, HTTPStatus.OK)
        self.assertEqual(dl_meta["sha256"], self.artifact_sha)
        self.assertEqual(dl_path, self.artifact_file.resolve())

        # Tampering with frozen artifact fails closed with 409 CONFLICT
        self.artifact_file.write_bytes(b"TAMPERED-BYTES")
        bad_code, bad_meta, bad_path = service.resolve_verified_artifact(receipt["fulfillment_token"])
        self.assertEqual(bad_code, HTTPStatus.CONFLICT)
        self.assertEqual(bad_meta["error"], "artifact_integrity_mismatch")
        self.assertIsNone(bad_path)

    def test_rejects_mismatched_capture_amount_and_forged_token(self) -> None:
        def fake_paypal(req, timeout=15):
            url = req.full_url
            if url.endswith("/v1/oauth2/token"):
                return FakeResponse({"access_token": "tok_test", "expires_in": 600})
            if url.endswith("/v2/checkout/orders"):
                return FakeResponse({"id": "PP-ORDER-TAMPER", "links": []})
            if url.endswith("/v2/checkout/orders/PP-ORDER-TAMPER/capture"):
                return FakeResponse(
                    {
                        "id": "PP-ORDER-TAMPER",
                        "status": "COMPLETED",
                        "purchase_units": [
                            {
                                "payments": {
                                    "captures": [
                                        {
                                            "id": "CAP-BAD",
                                            "status": "COMPLETED",
                                            "amount": {"currency_code": "USD", "value": "1.00"},
                                        }
                                    ]
                                }
                            }
                        ],
                    }
                )
            raise AssertionError(f"Unexpected URL: {url}")

        service = self._make_service(fake_paypal)
        service.create_checkout(
            sku="founding-beta-90d",
            customer_email="attacker@example.com",
            organization="BadCo",
            terms_accepted=True,
            return_url="https://bradcoreos.com/beta/onboarding.html",
            cancel_url="https://bradcoreos.com/beta/",
        )
        code, res = service.capture_and_verify_order("PP-ORDER-TAMPER")
        self.assertEqual(code, HTTPStatus.CONFLICT)
        self.assertEqual(res["error"], "payment_verification_mismatch")

        # Forged redirect/token must be rejected
        tok_code, tok_res = service.get_fulfillment_status("INVX-FAKE.9999999999.deadbeef")
        self.assertEqual(tok_code, HTTPStatus.UNAUTHORIZED)
        self.assertEqual(tok_res["error"], "unverified_order")

    def test_webhook_refund_revokes_fulfillment_token(self) -> None:
        def fake_paypal(req, timeout=15):
            url = req.full_url
            if url.endswith("/v1/oauth2/token"):
                return FakeResponse({"access_token": "tok_test", "expires_in": 600})
            if url.endswith("/v2/checkout/orders"):
                return FakeResponse({"id": "PP-ORDER-REF", "links": []})
            if url.endswith("/v2/checkout/orders/PP-ORDER-REF/capture"):
                return FakeResponse(
                    {
                        "id": "PP-ORDER-REF",
                        "status": "COMPLETED",
                        "purchase_units": [
                            {
                                "payments": {
                                    "captures": [
                                        {
                                            "id": "CAP-REF-1",
                                            "status": "COMPLETED",
                                            "amount": {"currency_code": "USD", "value": "2500.00"},
                                        }
                                    ]
                                }
                            }
                        ],
                    }
                )
            if url.endswith("/v1/notifications/verify-webhook-signature"):
                return FakeResponse({"verification_status": "SUCCESS"})
            raise AssertionError(f"Unexpected URL: {url}")

        service = self._make_service(fake_paypal)
        service.create_checkout(
            sku="founding-beta-90d",
            customer_email="buyer@example.com",
            organization="Org",
            terms_accepted=True,
            return_url="https://bradcoreos.com/beta/onboarding.html",
            cancel_url="https://bradcoreos.com/beta/",
        )
        _, receipt = service.capture_and_verify_order("PP-ORDER-REF")
        token = receipt["fulfillment_token"]

        headers = {
            "PAYPAL-AUTH-ALGO": "SHA256withRSA",
            "PAYPAL-CERT-URL": "https://api.sandbox.paypal.com/cert.pem",
            "PAYPAL-TRANSMISSION-ID": "tx-1",
            "PAYPAL-TRANSMISSION-SIG": "sig-valid",
            "PAYPAL-TRANSMISSION-TIME": "2026-12-30T00:00:00Z",
        }
        w_code, w_res = service.handle_webhook(
            headers,
            {"event_type": "PAYMENT.CAPTURE.REFUNDED", "resource": {"id": "CAP-REF-1"}},
        )
        self.assertEqual(w_code, HTTPStatus.OK)
        self.assertEqual(w_res["status"], "REFUNDED")

        # Token is now revoked
        st_code, _ = service.get_fulfillment_status(token)
        self.assertEqual(st_code, HTTPStatus.UNAUTHORIZED)


if __name__ == "__main__":
    unittest.main()
