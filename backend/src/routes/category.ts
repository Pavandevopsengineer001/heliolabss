import { Router } from 'express';
import { sendSuccess } from '@/utils/helpers';

const router = Router();

router.get('/', (req, res) => {
  res.json(sendSuccess({}, 'Categories endpoint'));
});

export default router;
