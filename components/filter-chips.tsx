"use client";

export function FilterChips({
  label,
  options,
  active,
  onChange,
}: {
  label: string;
  options: string[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={active === option}
          className={`min-h-10 rounded-md border px-3 text-sm transition-colors ${
            active === option ? "border-forest bg-forest text-paper" : "border-line text-muted hover:border-line hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
