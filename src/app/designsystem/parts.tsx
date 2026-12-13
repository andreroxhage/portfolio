import React from 'react';

// Layout helpers for /designsystem only. They add structure, never new styles.

export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-16">
      <h2
        id={`${id}-title`}
        className="text-2xl md:text-4xl font-medium tracking-tight leading-tight text-foreground"
      >
        {title}
      </h2>
      {note && (
        <p className="mt-2 text-sm text-muted-foreground max-w-2xl">{note}</p>
      )}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <h3 className="mb-4 text-xs tracking-wide text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

// One component: its name, its file and one "use" line, then a live example.
// Without children it is listed by name only, with the reason in `use`.
export function Entry({
  name,
  file,
  use,
  children,
}: {
  name: string;
  file: string;
  use: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="py-6 border-t border-border">
      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
        <h4 className="text-base font-medium text-foreground">{name}</h4>
        <code className="text-xs text-muted-foreground break-all">{file}</code>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{use}</p>
      {children && (
        <div className="mt-4 rounded-[20px] corner-squircle border border-border p-4 md:p-6 overflow-hidden">
          {children}
        </div>
      )}
    </div>
  );
}

export function Swatch({
  className,
  name,
}: {
  className: string;
  name: string;
}) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={`size-10 shrink-0 rounded-[8px] corner-squircle border border-border ${className}`}
      />
      <code className="text-xs text-foreground break-all">{name}</code>
    </div>
  );
}
