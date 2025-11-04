import { Etiqueta } from '../types/etiqueta';
import { EtiquetaModel } from '../models/etiqueta.model';
import { CreateEtiquetaInput, UpdateEtiquetaInput } from '../schemas/etiqueta.schema';

export default class EtiquetasService {
  create = async (input: CreateEtiquetaInput): Promise<Etiqueta> => {
    return EtiquetaModel.create(input.name);
  };

  list = async (): Promise<Etiqueta[]> => {
    return EtiquetaModel.findAll();
  };

  get = async (id: string): Promise<Etiqueta | undefined> => {
    return EtiquetaModel.findById(id);
  };

  update = async (id: string, updates: UpdateEtiquetaInput): Promise<Etiqueta | undefined> => {
    return EtiquetaModel.update(id, updates);
  };
}
