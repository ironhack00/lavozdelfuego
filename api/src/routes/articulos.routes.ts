import { Router } from 'express';
import ArticulosController from '../controllers/articulos.controller';

const router = Router();
const controller = new ArticulosController();

router.get('/', controller.list);
router.get('/:id', controller.get);

export default router;
