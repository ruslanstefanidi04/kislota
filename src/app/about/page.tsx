import { redirect } from "next/navigation";
import { getLocale, withLang } from "@/shared/lib/locale";

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  redirect(withLang("/", locale));
}
