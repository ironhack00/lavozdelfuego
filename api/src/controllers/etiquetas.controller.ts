import { Request, Response, NextFunction } from 'express';
import EtiquetasService from '../services/etiquetas.service';

export default class EtiquetasController {
  private readonly service: EtiquetasService;

  constructor(service?: EtiquetasService) {
    this.service = service ?? new EtiquetasService();
  }

  create = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const created = await this.service.create(req.body);
      return res.success(created, 'Etiqueta created', 201);
    } catch (error) {
      next(error);
    }
  };

  list = async (_req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const items = await this.service.list();
      return res.success(items, 'Etiquetas listed');
    } catch (error) {
      next(error);
    }
  };

  get = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const found = await this.service.get(req.params.id);
      if (!found) return next({ status: 404, message: 'Etiqueta not found', data: null });
      return res.success(found, 'Etiqueta fetched');
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<Response | void> => {
    try {
      const updated = await this.service.update(req.params.id, req.body);
      if (!updated) return next({ status: 404, message: 'Etiqueta not found', data: null });
      return res.success(updated, 'Etiqueta updated');
    } catch (error) {
      next(error);
    }
  };
}
