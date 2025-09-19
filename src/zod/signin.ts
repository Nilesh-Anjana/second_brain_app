// zod/signin.ts
import { z } from "zod";

export const signinSchema = z.object({
  username: z.string().min(3),      // username min 3 chars
  password: z.string().min(6),      // password min 6 chars
});
