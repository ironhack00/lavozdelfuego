import { Etiqueta } from '../types/etiqueta';
import { randomUUID } from 'crypto';

// In-memory storage (replace with db persistence later)
const etiquetas: Etiqueta[] = [];

export const EtiquetaModel = {
  create(name: string): Etiqueta {
    const entity: Etiqueta = { id: randomUUID(), name };
    etiquetas.push(entity);
    return entity;
  },
  findAll(): Etiqueta[] {
    return [...etiquetas];
  },
  findById(id: string): Etiqueta | undefined {
    return etiquetas.find(e => e.id === id);
  },
  update(id: string, updates: Partial<Pick<Etiqueta, 'name'>>): Etiqueta | undefined {
    const entity = etiquetas.find(e => e.id === id);
    if (!entity) return undefined;
    if (typeof updates.name === 'string') {
      entity.name = updates.name;
    }
    return entity;
  }
};
