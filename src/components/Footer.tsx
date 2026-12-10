import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-ink2">
      <p>© {site.fullName}</p>
      <ul className="flex gap-6">
        {site.github && (
          <li>
            <a href={site.github} className="hover:text-ink">
              GitHub
            </a>
          </li>
        )}
        {site.linkedin && (
          <li>
            <a href={site.linkedin} className="hover:text-ink">
              LinkedIn
            </a>
          </li>
        )}
      </ul>
    </footer>
  );
}
