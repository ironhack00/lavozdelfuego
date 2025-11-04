import { z } from 'zod';

export const createEtiquetaSchema = z.object({
  name: z.string().min(1, 'name is required').max(100, 'name too long')
});

export const updateEtiquetaSchema = z.object({
  name: z.string().min(1, 'name is required').max(100, 'name too long').optional()
});

export type CreateEtiquetaInput = z.infer<typeof createEtiquetaSchema>;
export type UpdateEtiquetaInput = z.infer<typeof updateEtiquetaSchema>;
