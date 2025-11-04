export interface ArticuloImage {
  name: string; // stored filename
  url: string;  // public URL
}

export interface Articulo {
  id: string;
  titulo: string;
  descripcion: string;
  contenido: string;
  etiquetasIds: string[]; // references to Etiqueta ids
  imagen?: ArticuloImage;
  activo: boolean;
}
