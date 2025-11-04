import { Request, Response, NextFunction } from 'express';
import ArticulosService from '../services/articulos.service';

export default class ArticulosController {
  private readonly service: ArticulosService;

  constructor(service?: ArticulosService) {
    this.service = service ?? new ArticulosService();
  }

  list = async (_req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const items = await this.service.list();
      return res.success(items, 'Articulos listed');
    } catch (error) {
      next(error);
    }
  };

  get = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const found = await this.service.get(req.params.id);
      if (!found) return next({ status: 404, message: 'Articulo not found', data: null });
      return res.success(found, 'Articulo fetched');
    } catch (error) {
      next(error);
    }
  };
}
