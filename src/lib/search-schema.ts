import { z } from "zod";

export const carSearchSchema = z.object({
  q: z.string().optional().catch(undefined),
  marca: z.string().optional().catch(undefined),
  pais: z.string().optional().catch(undefined),
  decada: z.coerce.number().optional().catch(undefined),
  ano: z.coerce.number().optional().catch(undefined),
  origem: z.string().optional().catch(undefined),
});
