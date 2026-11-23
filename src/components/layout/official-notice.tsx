const SOURCES = [
  { href: "https://administracion.gob.es", label: "administracion.gob.es" },
  {
    href: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-7888",
    label: "Ley 7/1985 (BOE)",
  },
  { href: "https://www.transportes.gob.es/carreteras", label: "transportes.gob.es" },
] as const;

function SourceLinks({ className }: { className?: string }) {
  return (
    <>
      {SOURCES.map((source, index) => (
        <span key={source.href}>
          {index > 0 ? " · " : null}
          <a
            href={source.href}
            target="_blank"
            rel="noreferrer"
            className={className ?? "font-semibold underline"}
          >
            {source.label}
          </a>
        </span>
      ))}
    </>
  );
}

/** Franja visible en el móvil: la revisión de Play tiene que verla sin buscar. */
export function OfficialNoticeBar() {
  return (
    <p className="shrink-0 border-b border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] leading-snug text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
      <span className="font-semibold">No es una app oficial</span> ni representa al Gobierno.
      Fuentes: <SourceLinks />
    </p>
  );
}

export function OfficialNoticeNote({
  className,
  general = false,
}: {
  className?: string;
  general?: boolean;
}) {
  return (
    <p className={className}>
      {general
        ? "QuejasVecinales no es una app oficial y no representa a ninguna administración. Fuentes oficiales: "
        : "Orientación informativa, no un trámite. QuejasVecinales no representa a esa administración. Fuentes oficiales: "}
      <SourceLinks />
    </p>
  );
}
