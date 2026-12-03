import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE } from "@/config/site";

const CONTACT_LINKS = [
  { label: "Telegram", href: SITE.contacts.telegram },
  { label: "Instagram", href: SITE.contacts.instagram },
  { label: "WhatsApp", href: SITE.contacts.whatsapp },
  { label: "Email", href: SITE.contacts.email ? `mailto:${SITE.contacts.email}` : "" },
].filter((c) => c.href);

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">{SITE.name}</span>
          <span>· Информатика пәнінен ҰБТ-ға тегін дайындық</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          {CONTACT_LINKS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {c.label}
            </a>
          ))}
          <Link href="/login" className="hover:text-foreground">
            Кіру
          </Link>
          <Link href="/register" className="hover:text-foreground">
            Тіркелу
          </Link>
          <span>© 2026 {SITE.name}</span>
        </div>
      </div>
    </footer>
  );
}
