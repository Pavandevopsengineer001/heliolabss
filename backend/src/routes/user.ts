import { Router } from 'express';
import { sendSuccess } from '@/utils/helpers';

const router = Router();

router.get('/', (req, res) => {
  res.json(sendSuccess({}, 'Users endpoint'));
});

export default router;
