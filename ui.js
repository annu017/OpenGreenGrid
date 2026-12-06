export const RUPEE = "\u20B9";

export const ROLE_STYLE = {
  SELLER: {
    label: "Selling",
    color: "#1e9e6a",
    dot: "bg-leaf",
    chip: "bg-leaf-soft text-leaf-deep",
  },
  BUYER: {
    label: "Buying",
    color: "#e4584b",
    dot: "bg-coral",
    chip: "bg-coral-soft text-coral-deep",
  },
  STORAGE: {
    label: "Storing",
    color: "#2e8fd6",
    dot: "bg-azure",
    chip: "bg-azure-soft text-azure-deep",
  },
  BALANCED: {
    label: "Balanced",
    color: "#8aa09a",
    dot: "bg-ink-faint",
    chip: "bg-ink/5 text-ink-soft",
  },
};

const ICONS = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  cloud: (
    <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.7 1.5A4 4 0 0 0 6.5 19z" />
  ),
  rain: (
    <>
      <path d="M17.5 15a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.7 1.5A4 4 0 0 0 6.5 15z" />
      <path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
};

export function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export function sentence(text) {
  const lower = String(text || "")
    .toLowerCase()
    .replace(/\bai\b/g, "AI");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function Section({ title, hint, children, className = "mt-14" }) {
  return (
    <section className={className}>
      <h2 className="font-display text-xl font-medium sm:text-2xl">{title}</h2>
      <p className="mb-5 mt-2 max-w-2xl text-sm text-ink-soft">{hint}</p>
      {children}
    </section>
  );
}
