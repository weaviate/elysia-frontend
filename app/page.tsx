const REDIRECT_URL = "https://github.com/weaviate/elysia";

export default function Home() {
  return (
    <p className="text-primary">
      Elysia has moved. Redirecting to{" "}
      <a href={REDIRECT_URL} className="underline">
        {REDIRECT_URL}
      </a>
      …
    </p>
  );
}
