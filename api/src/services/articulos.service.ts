import { Articulo } from '../types/articulo';
import { ArticuloModel } from '../models/articulo.model';
import { getBucket } from '../config/firebase';

export default class ArticulosService {
  list = async (): Promise<Articulo[]> => {
    return ArticuloModel.findAll();
  };

  get = async (id: string): Promise<Articulo | undefined> => {
    return ArticuloModel.findById(id);
  };

  // Placeholder for future image uploads using Firebase Storage
  uploadImage = async (filename: string, buffer: Buffer, contentType: string): Promise<{ name: string; url: string }> => {
    const bucket = getBucket();
    const file = bucket.file(filename);
    await file.save(buffer, { contentType, resumable: false, public: true });
    await file.makePublic();
    return { name: filename, url: file.publicUrl() };
  };
}
