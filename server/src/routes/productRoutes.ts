import { Router } from 'express';
import { db } from '../db.js';
import { Product } from '../types.js';

const router = Router();

// GET all products
router.get('/', (req, res) => {
  try {
    const products = db.getProducts();
    res.json({ success: true, count: products.length, data: products });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error fetching products' });
  }
});

// GET single product by ID
router.get('/:id', (req, res) => {
  try {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error fetching product' });
  }
});

// POST create new product
router.post('/', (req, res) => {
  try {
    const body: Product = req.body;
    if (!body.name || !body.category) {
      return res.status(400).json({ success: false, message: 'Product name and category are required' });
    }

    const isOil =
      body.categorySlug === 'oils' ||
      body.category?.toLowerCase().includes('oil') ||
      body.name?.toLowerCase().includes('oil');

    const newProduct: Product = {
      id: body.id || `prod-${Date.now()}`,
      name: body.name.trim(),
      shortName: body.shortName || body.name.trim().slice(0, 24),
      category: body.category,
      categorySlug: body.categorySlug || (isOil ? 'oils' : 'ghee'),
      subtitle: body.subtitle || (isOil ? '100% Traditional Wood-Pressed • Cold-Extracted Under 38°C • Zero Chemicals' : '100% Pure Vedic Organic Certified.'),
      rating: body.rating || 4.9,
      reviewsCount: body.reviewsCount || Math.floor(65 + Math.random() * 150),
      image: body.image || (isOil ? '/assets/images/products/Balck Mustord 01.png' : '/assets/images/ghee.jpg'),
      images: body.images && body.images.length > 0 ? body.images : [body.image || (isOil ? '/assets/images/products/Balck Mustord 01.png' : '/assets/images/ghee.jpg')],
      description: body.description || 'Handcrafted using traditional Vedic methods with 100% natural pure ingredients and zero chemical adulteration.',
      perks: body.perks || ['100% Native Pure & Chemical-Free', 'Lab Certified Purity'],
      variants: body.variants && body.variants.length > 0 ? body.variants : [
        { id: 'v1', size: '1 Unit', price: body.price || 1200, originalPrice: (body.price || 1200) * 1.25, saveText: '20% OFF' }
      ],
      tag: body.tag || 'New Arrival',
      tagColor: body.tagColor || 'gold',
      price: body.price || (body.variants?.[0]?.price) || 1200
    };

    const created = db.createProduct(newProduct);
    res.status(201).json({ success: true, message: 'Product created successfully', data: created });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error creating product' });
  }
});

// PUT update product
router.put('/:id', (req, res) => {
  try {
    const updated = db.updateProduct(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product updated successfully', data: updated });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error updating product' });
  }
});

// DELETE product
router.delete('/:id', (req, res) => {
  try {
    const deleted = db.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (e: any) {
    res.status(500).json({ success: false, message: e.message || 'Error deleting product' });
  }
});

export default router;
