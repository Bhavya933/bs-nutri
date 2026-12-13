import { Router } from 'express';
import { db } from '../db.js';
import { OrderItem } from '../types.js';

const router = Router();

// GET all orders (Admin / customer order tracking)
router.get('/', (req, res) => {
  try {
    const orders = db.getOrders();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error fetching orders' });
  }
});

// POST place new order (Checkout)
router.post('/', (req, res) => {
  try {
    const body = req.body;
    if (!body.items || !body.total) {
      return res.status(400).json({ success: false, message: 'Order items and total amount are required' });
    }

    const orderNum = body.orderNumber || `BS-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const dateStr = `${now.getDate()} ${now.toLocaleString('default', { month: 'short' })} ${now.getFullYear()}`;

    const newOrder: OrderItem = {
      id: `ord_${Date.now()}`,
      orderNumber: orderNum,
      date: dateStr,
      items: typeof body.items === 'string' ? body.items : JSON.stringify(body.items),
      total: body.total,
      status: 'processing',
      statusText: 'Processing',
      eta: '3-5 Business Days',
      courier: 'BlueDart Express Air',
      trackingNo: `BD${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      customerName: body.customerName || body.name || 'Valued Customer',
      phone: body.phone || '',
      address: body.address || '',
      city: body.city || '',
      pincode: body.pincode || '',
      paymentMethod: body.paymentMethod || 'Online UPI'
    };

    const created = db.createOrder(newOrder);
    res.status(201).json({ success: true, message: 'Order placed successfully', data: created });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error placing order' });
  }
});

// PATCH update order status, courier & tracking info (Admin Control Center)
router.patch('/:id/status', (req, res) => {
  try {
    const { status, statusText, courier, trackingNo } = req.body;
    const updated = db.updateOrderStatus(req.params.id, status, statusText, courier, trackingNo);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, message: 'Order status updated successfully', data: updated });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error updating order status' });
  }
});

export default router;
