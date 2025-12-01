import { z } from "zod";
import { de } from "zod/v4/locales";

export const proyectoSchema = z.object({
    name: z.string().min(3),
    description: z.string().optional(),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
});