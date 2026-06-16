import { z } from "zod";

import { emailRegex, passwordRegex, studentIdRegex } from "../lib/regex";


export const loginSchema = z.object({
  username: z.string().min(1, "Vui lòng nhập mã đăng nhập"),
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
});

export const registerSchema = z.object({
  email: z.string().regex(emailRegex, "Email không hợp lệ"),
  password: z.string().regex(
    passwordRegex,
    "Password: 8+ chars, A, a, 1, $."
  ),
  role: z.enum(["admin", "user"]).optional(),
});
