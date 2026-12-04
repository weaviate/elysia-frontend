import { redirect } from "next/navigation";

export default function NotFound() {
  redirect("https://github.com/weaviate/elysia");
}
