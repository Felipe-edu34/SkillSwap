"use server";

/**
 * ============================================================================
 * SERVER ACTIONS DE AUTENTICAÇÃO (Cadastro, Login e Logout)
 * Referência Pedagógica: Receita 20 (Server Actions com "use server")
 * ============================================================================
 * Centraliza todas as mutações de acesso no servidor:
 * - Valida os dados de entrada com Zod (`registerSchema` / `loginSchema`).
 * - Gera e verifica hashes de senha com `bcryptjs` (nunca salva senha pura).
 * - Grava/remove o token JWT assinado (`jose`) em cookie `HttpOnly`.
 */

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { registerSchema, loginSchema } from "@/lib/validators";
import { setSessionCookie, clearSessionCookie } from "@/lib/auth";

export interface AuthActionState {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

/**
 * Cadastra um novo estudante/mentor, cria sua sessão JWT HttpOnly e redireciona para /skills.
 */
export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  // Coordenadas opcionais capturadas via Browser Geolocation API no formulário
  const rawLat = formData.get("latitude");
  const rawLng = formData.get("longitude");

  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    institutionOrArea: formData.get("institutionOrArea"),
    city: formData.get("city"),
    bio: formData.get("bio") || "",
    latitude: rawLat && String(rawLat).trim() !== "" ? Number(rawLat) : null,
    longitude: rawLng && String(rawLng).trim() !== "" ? Number(rawLng) : null,
  });

  if (!parsed.success) {
    return {
      error: "Revise os campos destacados no formulário acadêmico.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const {
    name,
    email,
    password,
    institutionOrArea,
    city,
    bio,
    latitude,
    longitude,
  } = parsed.data;

  try {
    // Impede cadastro duplicado com o mesmo e-mail
    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return {
        error: "Já existe um estudante ou mentor cadastrado com este e-mail.",
      };
    }

    // Gera hash seguro da senha com custo 10 (bcryptjs)
    const passwordHash = await bcrypt.hash(password, 10);

    const createdUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        institutionOrArea,
        city,
        bio: bio || null,
        latitude: latitude ?? null,
        longitude: longitude ?? null,
      },
    });

    // Inicia sessão autenticada imediatamente gravando o cookie HttpOnly
    await setSessionCookie({
      sub: createdUser.id,
      name: createdUser.name,
      email: createdUser.email,
      institutionOrArea: createdUser.institutionOrArea,
    });
  } catch (err) {
    console.error("[registerAction error]:", err);
    return {
      error:
        "Não foi possível concluir o cadastro no momento. Verifique a conexão com o banco de dados.",
    };
  }

  // Invalida o cache do layout raiz para refletir o usuário logado (Receita 21)
  revalidatePath("/", "layout");
  redirect("/skills");
}

/**
 * Autentica um estudante existente comparando o hash bcrypt e grava o cookie de sessão.
 */
export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: "Preencha seu e-mail e senha corretamente.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { email, password } = parsed.data;
  const callbackUrl = String(formData.get("callbackUrl") || "/matches");

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        error: "Credenciais inválidas. Verifique seu e-mail ou senha.",
      };
    }

    // Compara a senha digitada com o hash salvo no PostgreSQL
    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    if (!passwordValid) {
      return {
        error: "Credenciais inválidas. Verifique seu e-mail ou senha.",
      };
    }

    await setSessionCookie({
      sub: user.id,
      name: user.name,
      email: user.email,
      institutionOrArea: user.institutionOrArea,
    });
  } catch (err) {
    console.error("[loginAction error]:", err);
    return {
      error:
        "Erro ao autenticar. Verifique se o banco PostgreSQL está ativo e populado.",
    };
  }

  revalidatePath("/", "layout");
  // Evita Open Redirect garantindo que callbackUrl seja um caminho interno relativo
  const safeRedirect =
    callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/matches";
  redirect(safeRedirect);
}

/**
 * Encerra a sessão removendo o cookie HttpOnly e redireciona para /login.
 */
export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  revalidatePath("/", "layout");
  redirect("/login");
}
