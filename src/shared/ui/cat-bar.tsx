import Link from "next/link";
import type { Locale } from "@/shared/lib/locale";
import { withLang } from "@/shared/lib/locale";

export type CatItem = {
  key: string;
  label: string;
  count: number;
};

export function CatBar({
  basePath,
  locale,
  allLabel,
  items,
  active,
}: {
  basePath: string;
  locale: Locale;
  allLabel: string;
  items: CatItem[];
  active: string | null;
}) {
  const total = items.reduce((n, item) => n + item.count, 0);

  return (
    <div className="acid-chips">
      <Link
        className="acid-chip"
        href={withLang(basePath, locale)}
        aria-current={!active ? "true" : undefined}
      >
        {allLabel} · {total}
      </Link>
      {items.map((item) => (
        <Link
          key={item.key}
          className="acid-chip"
          href={withLang(`${basePath}?cat=${item.key}`, locale)}
          aria-current={active === item.key ? "true" : undefined}
        >
          {item.label} · {item.count}
        </Link>
      ))}
    </div>
  );
}
