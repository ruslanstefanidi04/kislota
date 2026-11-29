import { ru } from "@/shared/i18n/ru";

export function GET() {
  const body = [
    "# FAQ · КИСЛОТА",
    "",
    ...ru.faq.items.flatMap((item) => [`Q: ${item.q}`, `A: ${item.a}`, ""]),
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
