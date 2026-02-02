import { z } from "zod";

// simulación de verificación de correo existente
const checkEmailExists = async (email: string) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return email === "test@correo.com";
};

export const registerSchema = z
  .object({
    name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),

    email: z
      .string()
      .email("Correo inválido")
      .refine(async (email) => !(await checkEmailExists(email)), {
        message: "El correo ya está registrado",
      }),

    password: z.string().min(6, "La contraseña debe tener mínimo 6 caracteres"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });
