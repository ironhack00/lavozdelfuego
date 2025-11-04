import { Router } from 'express';
import EtiquetasController from '../controllers/etiquetas.controller';
import { validateBody } from '../middleware/validateRequest';
import { createEtiquetaSchema, updateEtiquetaSchema } from '../schemas/etiqueta.schema';

const router = Router();
const controller = new EtiquetasController();

router.get('/', controller.list);
router.post('/', validateBody(createEtiquetaSchema), controller.create);
router.get('/:id', controller.get);
router.patch('/:id', validateBody(updateEtiquetaSchema), controller.update);

export default router;
