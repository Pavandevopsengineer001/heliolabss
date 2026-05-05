import { Router, Request, Response } from 'express';
import Product from '@/models/Product';
import { calculatePagination, sendSuccess, sendError } from '@/utils/helpers';

const router = Router();

// Get all products with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      skinType,
      skinConcern,
      minPrice,
      maxPrice,
      rating,
      isBestSeller,
      isNew,
      isOnOffer,
      spfLevel,
      sort = '-createdAt',
      search,
    } = req.query;

    const { skip, limit: pageLimit } = calculatePagination(Number(page), Number(limit));

    // Build filters
    const filters: any = {};
    if (category) filters.category = category;
    if (skinType) filters.skinType = { $in: (skinType as string).split(',') };
    if (skinConcern) filters.skinConcern = { $in: (skinConcern as string).split(',') };
    if (minPrice) filters.price = { ...filters.price, $gte: Number(minPrice) };
    if (maxPrice) filters.price = { ...filters.price, $lte: Number(maxPrice) };
    if (rating) filters.rating = { $gte: Number(rating) };
    if (isBestSeller === 'true') filters.isBestSeller = true;
    if (isNew === 'true') filters.isNew = true;
    if (isOnOffer === 'true') filters.isOnOffer = true;
    if (spfLevel) filters.spfLevel = { $gte: Number(spfLevel) };

    // Search
    if (search) {
      filters.$text = { $search: search as string };
    }

    // Get products
    const products = await Product.find(filters)
      .sort(String(sort))
      .skip(skip)
      .limit(pageLimit)
      .lean();

    const total = await Product.countDocuments(filters);

    return res.status(200).json(
      sendSuccess(
        {
          data: products,
          pagination: {
            page: Number(page),
            limit: pageLimit,
            total,
            pages: Math.ceil(total / pageLimit),
          },
        },
        'Products retrieved'
      )
    );
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Search products
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { q, limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json(sendError('Search query is required', 400));
    }

    const products = await Product.find({ $text: { $search: String(q) } })
      .limit(Number(limit))
      .lean();

    return res.status(200).json(sendSuccess(products, 'Products retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get best sellers
router.get('/best-sellers', async (req: Request, res: Response) => {
  try {
    const { limit = 8 } = req.query;

    const products = await Product.find({ isBestSeller: true })
      .limit(Number(limit))
      .lean();

    return res.status(200).json(sendSuccess(products, 'Best sellers retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get featured products
router.get('/featured', async (req: Request, res: Response) => {
  try {
    const { limit = 8 } = req.query;

    const products = await Product.find({
      $or: [{ isBestSeller: true }, { isOnOffer: true }, { doctorRecommended: true }],
    })
      .sort('-rating')
      .limit(Number(limit))
      .lean();

    return res.status(200).json(sendSuccess(products, 'Featured products retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get new arrivals
router.get('/new-arrivals', async (req: Request, res: Response) => {
  try {
    const { limit = 8 } = req.query;

    const products = await Product.find({ isNew: true })
      .sort('-createdAt')
      .limit(Number(limit))
      .lean();

    return res.status(200).json(sendSuccess(products, 'New arrivals retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get related products
router.get('/:id/related', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { limit = 4 } = req.query;

    const product = await Product.findById(id).lean();

    if (!product) {
      return res.status(404).json(sendError('Product not found', 404));
    }

    const products = await Product.find({
      _id: { $ne: product._id },
      $or: [
        { category: product.category },
        { skinType: { $in: product.skinType } },
        { skinConcern: { $in: product.skinConcern } },
      ],
    })
      .limit(Number(limit))
      .lean();

    return res.status(200).json(sendSuccess(products, 'Related products retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

// Get single product
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const product = await Product.findOne({ slug }).populate('relatedProducts');

    if (!product) {
      return res.status(404).json(sendError('Product not found', 404));
    }

    return res.status(200).json(sendSuccess(product, 'Product retrieved'));
  } catch (error: any) {
    return res.status(500).json(sendError(error.message, 500));
  }
});

export default router;
