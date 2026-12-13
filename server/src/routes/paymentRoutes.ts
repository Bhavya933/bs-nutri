import { Router } from 'express';
import crypto from 'crypto';

const router = Router();

function getRazorpayCredentials() {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  return { keyId, keySecret };
}

// Public payment configuration status (never returns keySecret)
router.get('/config', (_req, res) => {
  const { keyId, keySecret } = getRazorpayCredentials();
  res.json({
    success: true,
    provider: 'razorpay',
    keyId: keyId || null,
    configured: Boolean(keyId && keySecret)
  });
});

// Create Razorpay Order securely using Key ID + Key Secret on the server
router.post('/razorpay/order', async (req, res) => {
  try {
    const { keyId, keySecret } = getRazorpayCredentials();
    if (!keyId || !keySecret) {
      return res.status(503).json({
        success: false,
        message: 'Razorpay credentials not configured on server'
      });
    }

    const rawAmount = Number(req.body?.amount);
    if (!Number.isFinite(rawAmount) || rawAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid positive order amount (INR) is required'
      });
    }

    const amountInPaise = Math.round(rawAmount * 100);
    const currency = (req.body?.currency || 'INR').toUpperCase();
    const receipt = String(req.body?.receipt || `bsn_${Date.now()}`).slice(0, 40);

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency,
        receipt,
        payment_capture: 1
      })
    });

    const data: any = await rzpRes.json().catch(() => ({}));
    if (!rzpRes.ok || !data?.id) {
      return res.status(rzpRes.status || 502).json({
        success: false,
        message: data?.error?.description || 'Failed to create Razorpay order'
      });
    }

    return res.json({
      success: true,
      orderId: data.id,
      amount: data.amount,
      currency: data.currency || currency,
      keyId
    });
  } catch (e: any) {
    return res.status(500).json({
      success: false,
      message: e?.message || 'Razorpay order creation failed'
    });
  }
});

// Verify Razorpay payment signature using HMAC-SHA256
router.post('/razorpay/verify', (req, res) => {
  try {
    const { keySecret } = getRazorpayCredentials();
    if (!keySecret) {
      return res.status(503).json({
        success: false,
        verified: false,
        message: 'Razorpay secret not configured on server'
      });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Missing Razorpay verification parameters'
      });
    }

    const expectedHex = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedHex, 'utf8');
    const receivedBuf = Buffer.from(String(razorpay_signature), 'utf8');
    const verified =
      expectedBuf.length === receivedBuf.length && crypto.timingSafeEqual(expectedBuf, receivedBuf);

    if (!verified) {
      return res.status(400).json({
        success: false,
        verified: false,
        message: 'Invalid Razorpay payment signature'
      });
    }

    return res.json({
      success: true,
      verified: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id
    });
  } catch (e: any) {
    return res.status(500).json({
      success: false,
      verified: false,
      message: e?.message || 'Verification failed'
    });
  }
});

export default router;
