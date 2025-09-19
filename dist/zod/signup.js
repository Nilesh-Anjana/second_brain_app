// Define a schema for signup for zod
import { z } from "zod";
export const signupSchema = z.object({
    username: z.string().min(3), // username string, minimum 3 chars
    password: z.string().min(6), // password string, minimum 6 chars
});
//# sourceMappingURL=signup.js.map