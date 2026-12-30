/* INVAXIOM Beta Checkout, PayPal Business Readiness & Onboarding Portal Logic */
(function () {
  const OFFERS = {
    'founding-beta-90d': {
      sku: 'founding-beta-90d',
      title: 'INVAXIOM Founding Beta License',
      priceDisplay: '$2,500 USD',
      duration: '90-Day Evaluation License',
      seats: 'Up to 15 seats (organization evaluation)',
      platform: 'Windows 10 / 11 x64 (Android excluded)',
      included: 'INVAXIOM OS v3.6.5-Commercial software baseline + INVAXIOM Guardian v1.4.2-Commercial candidate + Offline Ed25519 License Token + 45-minute Founder Onboarding + Direct Engineering Feedback Channel',
      experimental: 'Unsigned private-beta binaries; physical hardware validation is a separate program; no third-party certification claimed; no live cloud AI service bundled.',
      renewal: 'Expires cleanly at 90 days unless renewed or upgraded by mutual written agreement; no automatic recurring charge or auto-renewal.',
      refund: 'Full refund available within 14 days prior to offline license token issuance, or if exact-build platform requirements are not met during founder onboarding.'
    },
    'guardian-team-pilot-30d': {
      sku: 'guardian-team-pilot-30d',
      title: 'Guardian v1.4.2 Engineering Team Pilot',
      priceDisplay: '$1,500 USD',
      duration: '30-Day Private Beta License',
      seats: '15 seats',
      platform: 'Windows 10 / 11 x64 · Configured stdio MCP workflows',
      included: 'Frozen Guardian v1.4.2-Commercial release package + Offline Ed25519 Pilot License + 45-minute Founder Onboarding + Direct Feedback Channel',
      experimental: 'Unsigned private-beta binaries; Android excluded; enforcement applies only to explicitly configured paired workflows, not every system application or network path.',
      renewal: 'Fixed 30-day controlled evaluation. No automatic GA credit, renewal, or ongoing commitment.',
      refund: 'Full refund prior to offline pilot token issuance if compatibility criteria are not confirmed.'
    },
    'guardian-commercial': {
      sku: 'guardian-commercial',
      title: 'Guardian Commercial Early Access',
      priceDisplay: '$499 USD',
      duration: 'Commercial Early Access Edition',
      seats: 'Commercial organization edition',
      platform: 'Windows 10 / 11 x64',
      included: 'Guardian local text review & redaction + Commercial license edition + Premium review policy profiles + Offline signed license token',
      experimental: 'Unsigned Windows release candidate; not an antivirus or system-wide network firewall; no medical, physical safety, or defense capabilities claimed.',
      renewal: 'Exact release-candidate build and license terms confirmed in writing before payment capture.',
      refund: 'Confirm build & terms prior to payment; refundable before offline license token delivery.'
    },
    'guardian-founders-pro': {
      sku: 'guardian-founders-pro',
      title: 'Guardian Founders Pro Early Access',
      priceDisplay: '$29 USD',
      duration: 'Individual Early Access Edition',
      seats: '1 user (offline token, not device-bound)',
      platform: 'Windows 10 / 11 x64',
      included: 'Home Shield local review & redaction + Offline signed license token + Additional review policy profiles + Optional independent second keyholder',
      experimental: 'Unsigned Windows release candidate; optional browser companion separately scoped; not a system-wide firewall.',
      renewal: 'One-time early access license confirmed prior to payment; no automatic subscription.',
      refund: 'Confirm build & terms prior to payment; refundable before offline license token delivery.'
    }
  };

  const apiMeta = document.querySelector('meta[name="invaxiom-api-base"]');
  const apiBase = apiMeta ? apiMeta.getAttribute('content').replace(/\/+$/, '') : '';

  /* ========================================================================
     BETA CHECKOUT PAGE CONTROLLER (/beta/index.html)
     ======================================================================== */
  const checkoutForm = document.getElementById('beta-checkout-form');
  if (checkoutForm) {
    const tierButtons = [...document.querySelectorAll('[data-offer-sku]')];
    const summaryTitle = document.getElementById('summary-title');
    const summaryPrice = document.getElementById('summary-price');
    const termIncluded = document.getElementById('term-included');
    const termPlatform = document.getElementById('term-platform');
    const termDuration = document.getElementById('term-duration');
    const termExperimental = document.getElementById('term-experimental');
    const termRenewal = document.getElementById('term-renewal');
    const termRefund = document.getElementById('term-refund');
    const paypalBanner = document.getElementById('paypal-status-banner');
    const submitBtn = document.getElementById('checkout-submit-btn');
    const outputBox = document.getElementById('order-output');
    const outputTitle = document.getElementById('order-output-title');
    const outputText = document.getElementById('order-output-text');
    const outputSummaryCode = document.getElementById('order-summary-code');
    const mailtoLink = document.getElementById('order-mailto-link');
    const copySummaryBtn = document.getElementById('copy-order-btn');

    let selectedSku = 'founding-beta-90d';
    let livePayPalReady = false;

    function selectOffer(sku) {
      const offer = OFFERS[sku];
      if (!offer) return;
      selectedSku = sku;
      tierButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.offerSku === sku)));
      if (summaryTitle) summaryTitle.textContent = offer.title;
      if (summaryPrice) summaryPrice.textContent = offer.priceDisplay;
      if (termIncluded) termIncluded.textContent = offer.included;
      if (termPlatform) termPlatform.textContent = offer.platform;
      if (termDuration) termDuration.textContent = offer.duration + ' · ' + offer.seats;
      if (termExperimental) termExperimental.textContent = offer.experimental;
      if (termRenewal) termRenewal.textContent = offer.renewal;
      if (termRefund) termRefund.textContent = offer.refund;
      if (window.INVAXIOM_ANALYTICS) {
        window.INVAXIOM_ANALYTICS.track('product_engagement', { label: 'select_offer', tier: sku });
      }
    }

    // Honor URL query (?tier=guardian-team-pilot-30d) or hash (#offer-guardian)
    const params = new URLSearchParams(window.location.search);
    const initialTier = params.get('tier');
    if (initialTier && OFFERS[initialTier]) {
      selectOffer(initialTier);
    } else if (window.location.hash === '#offer-guardian') {
      selectOffer('guardian-team-pilot-30d');
    } else {
      selectOffer('founding-beta-90d');
    }

    tierButtons.forEach((btn) => {
      btn.addEventListener('click', () => selectOffer(btn.dataset.offerSku));
    });

    // Quick-select buttons on product cards
    document.querySelectorAll('[data-jump-sku]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectOffer(btn.dataset.jumpSku);
        const panel = document.getElementById('checkout-panel');
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Probe optional backend PayPal Business readiness without exposing any secrets
    async function checkPayPalBackend() {
      if (!apiBase) return;
      try {
        const resp = await fetch(apiBase + '/api/paypal/config', { method: 'GET' });
        if (!resp.ok) return;
        const cfg = await resp.json();
        if (cfg && cfg.paypal_ready) {
          livePayPalReady = true;
          if (paypalBanner) {
            paypalBanner.innerHTML =
              '<strong>PayPal Business Checkout Active (' +
              (cfg.env === 'live' ? 'Live' : 'Sandbox') +
              '):</strong> Payments are verified server-side via PayPal Orders v2 before download access and license fulfillment are issued.';
          }
          if (submitBtn) submitBtn.textContent = 'Continue to PayPal Business Checkout ↗';
        }
      } catch {
        /* Fallback cleanly to Founder PayPal Business Invoice mode */
      }
    }
    checkPayPalBackend();

    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const offer = OFFERS[selectedSku];
      const nameVal = (document.getElementById('buyer-name')?.value || '').trim();
      const emailVal = (document.getElementById('buyer-email')?.value || '').trim();
      const orgVal = (document.getElementById('buyer-org')?.value || '').trim();
      const termsChecked = Boolean(document.getElementById('terms-consent')?.checked);

      if (!emailVal || !emailVal.includes('@') || !termsChecked) return;

      if (window.INVAXIOM_ANALYTICS) {
        window.INVAXIOM_ANALYTICS.track('checkout_initiated', {
          label: livePayPalReady ? 'paypal_orders_v2' : 'paypal_business_invoice_request',
          tier: selectedSku
        });
      }

      if (livePayPalReady && apiBase) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Creating Verified PayPal Order…';
        }
        try {
          const resp = await fetch(apiBase + '/api/paypal/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sku: offer.sku,
              email: emailVal,
              organization: orgVal || nameVal,
              terms_accepted: true,
              return_url: window.location.origin + '/beta/onboarding.html',
              cancel_url: window.location.origin + '/beta/#checkout-panel'
            })
          });
          const data = await resp.json();
          if (resp.ok && data.approve_url) {
            window.location.href = data.approve_url;
            return;
          }
        } catch {
          /* Fall through to honest error/invoice notice */
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Continue to PayPal Business Checkout ↗';
          }
        }
      }

      // Honest, non-simulated PayPal Business Invoice Request when live API credentials are pending founder activation
      const refId =
        'INVX-' +
        new Date().toISOString().slice(0, 10).replace(/-/g, '') +
        '-' +
        Math.random().toString(36).slice(2, 6).toUpperCase();
      const acceptedAt = new Date().toISOString();

      const summaryLines = [
        'INVAXIOM PAYPAL BUSINESS ORDER & LICENSE REQUEST',
        'Order Reference: ' + refId,
        'Selected Offer: ' + offer.title + ' (' + offer.priceDisplay + ')',
        'SKU: ' + offer.sku,
        'Duration / Scope: ' + offer.duration + ' · ' + offer.seats,
        'Platform Confirmed: ' + offer.platform,
        'Customer Name: ' + (nameVal || 'Not provided'),
        'Customer Email: ' + emailVal,
        'Organization: ' + (orgVal || 'Individual / Independent'),
        'License Terms Acknowledged: YES (' + acceptedAt + ')',
        'Preferred Payment Method: PayPal Business Invoice (Verified Payment Prior to Offline Ed25519 License Delivery)'
      ].join('\n');

      const subject = encodeURIComponent(
        'INVAXIOM Beta Order [' + refId + '] — ' + offer.title + ' (' + offer.priceDisplay + ')'
      );
      const body = encodeURIComponent(summaryLines);

      if (outputBox) outputBox.hidden = false;
      if (outputTitle) outputTitle.textContent = 'Order Request Prepared · Reference ' + refId;
      if (outputText) {
        outputText.textContent =
          'No payment has been charged yet. Automated PayPal Business API capture activates once the backend server is configured with live PayPal Business credentials. Send this structured order request now to receive an official PayPal Business Invoice, exact frozen build hash confirmation, and onboarding schedule.';
      }
      if (outputSummaryCode) outputSummaryCode.textContent = summaryLines;
      if (mailtoLink) mailtoLink.href = 'mailto:bholmes@bradcoreos.com?subject=' + subject + '&body=' + body;
      if (outputBox) outputBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (copySummaryBtn && outputSummaryCode) {
      copySummaryBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(outputSummaryCode.textContent || '');
          copySummaryBtn.textContent = 'Copied Order Summary ✓';
          window.setTimeout(() => {
            copySummaryBtn.textContent = 'Copy Order Summary';
          }, 2200);
        } catch {
          copySummaryBtn.textContent = 'Select Text Above to Copy';
        }
      });
    }
  }

  /* ========================================================================
     CUSTOMER ONBOARDING & FULFILLMENT PORTAL (/beta/onboarding.html)
     ======================================================================== */
  const onboardStatus = document.getElementById('onboarding-verification-card');
  if (onboardStatus) {
    const statusBadge = document.getElementById('onboard-status-badge');
    const statusDetail = document.getElementById('onboard-status-detail');
    const verifiedBox = document.getElementById('verified-download-box');
    const dlLink = document.getElementById('verified-download-link');
    const dlHash = document.getElementById('verified-artifact-hash');
    const dlReceipt = document.getElementById('verified-receipt-meta');

    const qs = new URLSearchParams(window.location.search);
    const ppToken = qs.get('token'); // PayPal return query parameter (order ID) — NEVER trusted without server capture!
    const signedToken = qs.get('fulfillment');

    async function hydrateFulfillment() {
      if (!apiBase) return;
      try {
        let data = null;
        if (ppToken) {
          const resp = await fetch(apiBase + '/api/paypal/capture-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ paypal_order_id: ppToken })
          });
          data = await resp.json();
        } else if (signedToken) {
          const resp = await fetch(
            apiBase + '/api/fulfillment/status?token=' + encodeURIComponent(signedToken)
          );
          data = await resp.json();
        }
        if (data && data.verified) {
          if (statusBadge) statusBadge.textContent = 'PAYMENT VERIFIED · RECEIPT ' + data.receipt_number;
          if (statusDetail) {
            statusDetail.textContent =
              'Verified server-side PayPal capture (' +
              data.paypal_capture_id +
              ') for ' +
              data.product_name +
              ' ($' +
              data.amount_usd +
              ' USD).';
          }
          if (verifiedBox) verifiedBox.hidden = false;
          if (dlLink) {
            dlLink.href = apiBase + data.download_url;
            dlLink.addEventListener('click', () => {
              if (window.INVAXIOM_ANALYTICS) {
                window.INVAXIOM_ANALYTICS.track('download_completed', {
                  label: data.artifact_filename || data.sku,
                  tier: data.sku
                });
              }
            });
          }
          if (dlHash) dlHash.textContent = data.artifact_sha256 || 'Pending manifest staging';
          if (dlReceipt) {
            dlReceipt.textContent =
              'Order: ' + data.order_ref + ' · Edition: ' + data.edition_label + ' · Platform: ' + data.platform;
          }
          if (window.INVAXIOM_ANALYTICS) {
            window.INVAXIOM_ANALYTICS.track('purchase_completed', {
              label: data.receipt_number,
              tier: data.sku
            });
          }
        } else if (ppToken || signedToken) {
          if (statusBadge) statusBadge.textContent = 'VERIFICATION REQUIRED · NOT YET CONFIRMED';
          if (statusDetail) {
            statusDetail.textContent =
              'Browser redirect parameters alone are never accepted as proof of payment. Server-side PayPal verification did not confirm a completed capture for this reference.';
          }
        }
      } catch {
        /* Keep safe unverified state */
      }
    }
    hydrateFulfillment();

    // Copy PowerShell SHA-256 verification helper
    const copyHashCmdBtn = document.getElementById('copy-hash-cmd-btn');
    const hashCmdEl = document.getElementById('powershell-hash-cmd');
    if (copyHashCmdBtn && hashCmdEl) {
      copyHashCmdBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(hashCmdEl.textContent || '');
          copyHashCmdBtn.textContent = 'Command Copied ✓';
          window.setTimeout(() => {
            copyHashCmdBtn.textContent = 'Copy PowerShell Checksum Command';
          }, 2200);
        } catch {
          copyHashCmdBtn.textContent = 'Select Command Above to Copy';
        }
      });
    }
  }
})();
