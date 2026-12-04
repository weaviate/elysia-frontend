import { redirect } from "next/navigation";

export const REDIRECT_URL = "https://github.com/weaviate/elysia";

export function redirectToGitHub(): never {
  redirect(REDIRECT_URL);
}
