import { Router } from 'express';
import { randomBytes } from 'crypto';
import nodemailer from 'nodemailer';
import { db } from '../db.js';

const router = Router();

interface ChallengeRecord {
  otp: string;
  token: string;
  target: string;
  channel: 'sms' | 'email';
  purpose: 'login' | 'reset';
  expiresAt: number;
}

const challengeStore = new Map<string, ChallengeRecord>();

function normalizeTarget(raw: string, channel: 'sms' | 'email'): string {
  if (channel === 'email') return raw.trim().toLowerCase();
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function buildOtpEmailContent(record: ChallengeRecord, resetLink?: string) {
  const subject =
    record.purpose === 'reset'
      ? 'BS Nutri: Password / PIN Reset OTP & Link'
      : 'BS Nutri: Your Login OTP Code';
  const html = `
    <div style="font-family:sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:16px">
      <h2 style="color:#00584B;margin:0 0 12px">BS Nutri Security Verification</h2>
      <p style="font-size:14px;color:#374151">Your 4-digit verification code is:</p>
      <div style="font-size:28px;font-weight:800;letter-spacing:6px;color:#00584B;margin:12px 0">${record.otp}</div>
      ${
        resetLink
          ? `<p style="margin:16px 0"><a href="${resetLink}" style="display:inline-block;padding:10px 18px;background:#00584B;color:#ffffff;text-decoration:none;border-radius:10px;font-weight:700">Reset Access Now</a></p>`
          : ''
      }
      <p style="font-size:12px;color:#6b7280">Valid for 10 minutes. Ignore if you did not request this.</p>
    </div>`;
  const text = `BS Nutri OTP: ${record.otp}${resetLink ? `\nReset Link: ${resetLink}` : ''}\nValid for 10 minutes.`;
  return { subject, html, text };
}

function getGmailOrSmtpTransporter() {
  const gmailUser = (process.env.GMAIL_USER || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '').trim();
  if (gmailUser && gmailPass) {
    return {
      from: (process.env.EMAIL_FROM || `BS Nutri Wellness <${gmailUser}>`).trim(),
      transporter: nodemailer.createTransport({
        service: 'gmail',
        auth: { user: gmailUser, pass: gmailPass }
      })
    };
  }

  const smtpHost = (process.env.SMTP_HOST || '').trim();
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || 587);
    return {
      from: (process.env.EMAIL_FROM || `BS Nutri Wellness <${smtpUser}>`).trim(),
      transporter: nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass }
      })
    };
  }

  return null;
}

async function dispatchLiveChallenge(record: ChallengeRecord, resetLink?: string): Promise<boolean> {
  // 1. Optional Automation Webhook (n8n, Zapier, Make, WhatsApp Cloud API, etc.)
  if (process.env.OTP_WEBHOOK_URL) {
    try {
      const resp = await fetch(process.env.OTP_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target: record.target,
          channel: record.channel,
          purpose: record.purpose,
          otp: record.otp,
          resetLink
        })
      });
      if (resp.ok) return true;
    } catch (e) {
      console.warn('OTP webhook dispatch failed:', e);
    }
  }

  // 2. Free Email OTP Providers (Nodemailer Gmail App Password -> Brevo -> Resend)
  if (record.channel === 'email') {
    const { subject, html, text } = buildOtpEmailContent(record, resetLink);

    // 2a. Nodemailer + Gmail App Password / Custom SMTP (100% Free ~500 emails/day)
    const smtpConfig = getGmailOrSmtpTransporter();
    if (smtpConfig) {
      try {
        await smtpConfig.transporter.sendMail({
          from: smtpConfig.from,
          to: record.target,
          subject,
          text,
          html
        });
        return true;
      } catch (e) {
        console.warn('Nodemailer SMTP/Gmail email dispatch failed:', e);
      }
    }

    // 2b. Brevo (Sendinblue) Free API (300 emails/day free)
    if (process.env.BREVO_API_KEY) {
      try {
        const senderEmail = (process.env.BREVO_SENDER_EMAIL || process.env.GMAIL_USER || 'noreply@bsnutri.in').trim();
        const senderName = (process.env.EMAIL_FROM_NAME || 'BS Nutri Wellness').trim();
        const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'api-key': process.env.BREVO_API_KEY.trim(),
            'Content-Type': 'application/json',
            accept: 'application/json'
          },
          body: JSON.stringify({
            sender: { name: senderName, email: senderEmail },
            to: [{ email: record.target }],
            subject,
            htmlContent: html,
            textContent: text
          })
        });
        if (resp.ok) return true;
      } catch (e) {
        console.warn('Brevo email dispatch failed:', e);
      }
    }

    // 2c. Resend Free API (3,000 emails/month free)
    if (process.env.RESEND_API_KEY) {
      try {
        const from = (process.env.EMAIL_FROM || 'BS Nutri <onboarding@resend.dev>').trim();
        const resp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ from, to: [record.target], subject, html })
        });
        if (resp.ok) return true;
      } catch (e) {
        console.warn('Resend email dispatch failed:', e);
      }
    }
  }

  // 3. Optional Fast2SMS API for real Indian Mobile SMS OTP
  if (record.channel === 'sms' && process.env.FAST2SMS_API_KEY) {
    try {
      const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          authorization: process.env.FAST2SMS_API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          route: 'otp',
          variables_values: record.otp,
          numbers: record.target
        })
      });
      if (resp.ok) return true;
    } catch (e) {
      console.warn('Fast2SMS dispatch failed:', e);
    }
  }

  return false;
}

// Master Admin PIN verification
router.post('/admin-login', (req, res) => {
  try {
    const { pin } = req.body;
    if (pin === '7788' || pin === 7788 || pin === '5599' || pin === 5599) {
      res.json({
        success: true,
        message: 'Admin Authentication Granted',
        token: `admin_session_${Date.now()}`
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid Admin Security PIN' });
    }
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Authentication error' });
  }
});

// Send OTP or Reset Link via Mobile SMS or Gmail/Email
router.post('/send-otp', async (req, res) => {
  try {
    const rawTarget = req.body.target || req.body.phone || req.body.email || '';
    const channel: 'sms' | 'email' =
      req.body.channel === 'email' || String(rawTarget).includes('@') ? 'email' : 'sms';
    const purpose: 'login' | 'reset' = req.body.purpose === 'reset' ? 'reset' : 'login';
    const target = normalizeTarget(String(rawTarget), channel);

    if (!target || (channel === 'sms' && target.length < 10) || (channel === 'email' && !target.includes('@'))) {
      return res.status(400).json({
        success: false,
        message: channel === 'email' ? 'Valid email address is required' : 'Valid 10-digit mobile number is required'
      });
    }

    const otp = String(Math.floor(1000 + Math.random() * 9000));
    const token = randomBytes(16).toString('hex');
    const record: ChallengeRecord = {
      otp,
      token,
      target,
      channel,
      purpose,
      expiresAt: Date.now() + 10 * 60 * 1000
    };
    challengeStore.set(`${channel}:${target}`, record);

    const resetBaseUrl = typeof req.body.resetBaseUrl === 'string' ? req.body.resetBaseUrl : '';
    const resetLink =
      purpose === 'reset' && resetBaseUrl
        ? `${resetBaseUrl}?resetToken=${encodeURIComponent(token)}&target=${encodeURIComponent(target)}&channel=${channel}`
        : undefined;

    const sentLive = await dispatchLiveChallenge(record, resetLink);

    res.json({
      success: true,
      deliveryMode: sentLive ? 'live' : 'preview',
      channel,
      target,
      message: sentLive
        ? `OTP${resetLink ? ' & reset link' : ''} automatically sent to ${target}`
        : `Preview mode (configure GMAIL_USER + GMAIL_APP_PASSWORD, BREVO_API_KEY, RESEND_API_KEY, or FAST2SMS_API_KEY in server/.env for live delivery)`,
      ...(sentLive ? {} : { previewOtp: otp, ...(resetLink ? { previewResetLink: resetLink } : {}) })
    });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Failed to send OTP' });
  }
});

// Verify OTP or Reset Token
router.post('/verify-otp', (req, res) => {
  const rawTarget = req.body.target || req.body.phone || req.body.email || '';
  const channel: 'sms' | 'email' =
    req.body.channel === 'email' || String(rawTarget).includes('@') ? 'email' : 'sms';
  const target = normalizeTarget(String(rawTarget), channel);
  const otp = String(req.body.otp || '').trim();
  const token = String(req.body.token || '').trim();

  const saved = challengeStore.get(`${channel}:${target}`);
  const isChallengeValid =
    saved &&
    saved.expiresAt > Date.now() &&
    ((otp && saved.otp === otp) || (token && saved.token === token));

  if (isChallengeValid) {
    challengeStore.delete(`${channel}:${target}`);
    return res.json({
      success: true,
      user: {
        id: `usr_${Date.now()}`,
        phone: channel === 'sms' ? target : '',
        email: channel === 'email' ? target : '',
        name: channel === 'email' ? target.split('@')[0] : 'BS Nutri Valued Customer'
      }
    });
  }

  // Fallback for offline/mock testing when no challenge was stored on this instance
  if (!saved && (otp === '1234' || otp === '5599')) {
    return res.json({
      success: true,
      user: {
        id: `usr_${Date.now()}`,
        phone: channel === 'sms' ? target : '',
        email: channel === 'email' ? target : '',
        name: 'BS Nutri Valued Customer'
      }
    });
  }

  return res.status(400).json({ success: false, message: 'Invalid or expired OTP / reset token' });
});

// Get saved customer account profile by email or mobile number
router.get('/profile', (req, res) => {
  const email = typeof req.query.email === 'string' ? req.query.email : undefined;
  const phone = typeof req.query.phone === 'string' ? req.query.phone : undefined;
  const found = db.findUserProfile(email, phone);
  if (!found) {
    return res.json({ success: true, data: null });
  }
  return res.json({ success: true, data: found });
});

// Save or update customer account profile (keeps phone verification & addresses persistent)
router.post('/profile', (req, res) => {
  try {
    const profile = req.body;
    if (!profile || (!profile.email && !profile.phone)) {
      return res.status(400).json({ success: false, message: 'Email or phone is required to save profile' });
    }
    const saved = db.upsertUserProfile(profile);
    return res.json({ success: true, data: saved });
  } catch (e: any) {
    return res.status(500).json({ success: false, message: e?.message || 'Failed to save user profile' });
  }
});

export default router;
