import { Router } from 'express';
import { db } from '../db.js';
import { CouponItem } from '../types.js';

const router = Router();

// GET active coupons
router.get('/', (req, res) => {
  try {
    const coupons = db.getCoupons();
    res.json({ success: true, count: coupons.length, data: coupons });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error fetching coupons' });
  }
});

// POST validate coupon code
router.post('/validate', (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ success: false, message: 'Coupon code is required' });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupons = db.getCoupons();
    const match = coupons.find((c) => c.code.toUpperCase() === cleanCode && c.isActive);

    if (!match) {
      return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
    }

    res.json({
      success: true,
      message: `${match.discountPercent}% OFF coupon applied successfully!`,
      data: match
    });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error validating coupon' });
  }
});

// POST add coupon (Admin)
router.post('/', (req, res) => {
  try {
    const { code, discountPercent, description } = req.body;
    if (!code || !discountPercent) {
      return res.status(400).json({ success: false, message: 'Code and discount percentage are required' });
    }

    const newCoupon: CouponItem = {
      id: `c_${Date.now()}`,
      code: code.trim().toUpperCase(),
      discountPercent: Number(discountPercent),
      description: description || `${discountPercent}% Flat Discount`,
      isActive: true
    };

    const created = db.createCoupon(newCoupon);
    res.status(201).json({ success: true, message: 'Coupon added successfully', data: created });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error adding coupon' });
  }
});

// DELETE coupon (Admin)
router.delete('/:id', (req, res) => {
  try {
    const deleted = db.deleteCoupon(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }
    res.json({ success: true, message: 'Coupon deleted successfully' });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error deleting coupon' });
  }
});

export default router;
