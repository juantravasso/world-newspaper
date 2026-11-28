import Link from "next/link";

const footerLinks = [
  {
    href:
      "/termos",

    label:
      "Termos de uso",
  },
  {
    href:
      "/privacidade",

    label:
      "Privacidade",
  },
];

export function SiteFooter() {
  return (
    <footer
      className="
        mt-16 border-t border-border
      "
    >
      <div
        className="
          page-container
          flex flex-col gap-3
          py-8 text-sm
          text-muted-foreground
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <p>
          Paralelo (beta). Manchetes e
          imagens pertencem aos veículos
          de origem.
        </p>

        <nav
          aria-label="Links institucionais"
          className="flex gap-5"
        >
          {footerLinks.map(
            (link) => (
              <Link
                key={
                  link.href
                }
                href={
                  link.href
                }
                className="
                  transition-colors
                  hover:text-foreground
                "
              >
                {
                  link.label
                }
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
