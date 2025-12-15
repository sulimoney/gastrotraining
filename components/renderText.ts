import { DEFAULT_LOCAL, LOCAL_STORAGE_KEY } from "@/flowcharts/localGuideline";

function loadLocalOverrides(): Record<string, string> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : null;
  } catch {
    return null;
  }
}

export function renderText(input: string): string {
  const overrides = loadLocalOverrides();
  const dict = overrides ? { ...DEFAULT_LOCAL, ...overrides } : DEFAULT_LOCAL;

  return input.replace(/\{\{([A-Z0-9_]+)\}\}/g, (_, key) => {
    return dict[key] ?? `{{${key}}}`;
  });
}

