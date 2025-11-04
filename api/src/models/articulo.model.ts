import { randomUUID } from 'crypto';
import { Articulo } from '../types/articulo';

const articulos: Articulo[] = [];

export const ArticuloModel = {
  seed(samples: Articulo[] = []): void {
    articulos.splice(0, articulos.length, ...samples);
  },
  create(data: Omit<Articulo, 'id'>): Articulo {
    const entity: Articulo = { id: randomUUID(), ...data };
    articulos.push(entity);
    return entity;
  },
  findAll(): Articulo[] {
    return [...articulos];
  },
  findById(id: string): Articulo | undefined {
    return articulos.find(a => a.id === id);
  }
};
