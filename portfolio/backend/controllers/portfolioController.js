import Portfolio from '../models/Portfolio.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { portfolioUpdateSchema } from '../utils/validators.js';
import { DEFAULT_PORTFOLIO } from '../services/seedService.js';

export const getPortfolio = asyncHandler(async (_req, res) => {
  let portfolio = await Portfolio.findOne({ singletonKey: 'primary' });

  if (!portfolio) {
    portfolio = await Portfolio.create(DEFAULT_PORTFOLIO);
  }

  res.status(200).json({
    success: true,
    data: portfolio,
  });
});

export const updatePortfolio = asyncHandler(async (req, res) => {
  const payload = portfolioUpdateSchema.parse(req.body);

  const portfolio = await Portfolio.findOneAndUpdate(
    { singletonKey: 'primary' },
    { $set: payload },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  res.status(200).json({
    success: true,
    message: 'Portfolio information updated successfully.',
    data: portfolio,
  });
});
