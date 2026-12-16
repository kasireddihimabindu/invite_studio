export type LanguageVariant = 'emerald' | 'slate' | 'violet';

export interface LanguageBadge {
  label: string;
  script?: string | null;
  variant: LanguageVariant;
}

export interface HouseholdRecord {
  id: string;
  celebration_id: string;
  household_title: string;
  form_of_address: string;
  member_count: number;
  relationship: string;
  household_group: string;
  phone: string;
  city: string;
  language: LanguageBadge;
  assigned_functions: string[];
  delivery_method: string;
  source_label: string;
  duplicate_of_id?: string | null;
}

export interface DuplicatePair {
  primary: HouseholdRecord;
  duplicate: HouseholdRecord;
}

export interface HouseholdsResponse {
  households: HouseholdRecord[];
  summary: {
    household_count: number;
    guest_count: number;
  };
  duplicate_alert: DuplicatePair | null;
}

export interface CreateHouseholdInput {
  celebration_id: string;
  household_title: string;
  form_of_address: string;
  member_count: number;
  relationship: string;
  household_group: string;
  phone: string;
  city: string;
  language_label: string;
  language_script?: string | null;
  language_variant: LanguageVariant;
  assigned_functions: string[];
  delivery_method: string;
  source_label?: string;
}

export interface CelebrationOption {
  id: string;
  title: string;
  functions: string[];
}

const API_BASE =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_URL ||
  'http://localhost:8000';

export async function fetchCelebrationsList(): Promise<CelebrationOption[]> {
  const res = await fetch(`${API_BASE}/api/celebrations`);
  if (!res.ok) return [];
  const data = await res.json();
  const list = Array.isArray(data) ? data : data.celebrations || data.items || [];
  return list.map((item: Record<string, unknown>) => {
    const rawFns = Array.isArray(item.functions) ? item.functions : [];
    const fnNames = rawFns.map((f) =>
      typeof f === 'string' ? f : String((f as { name?: string })?.name || f)
    );
    return {
      id: String(item.id || ''),
      title: String(item.title || item.name || 'Untitled Celebration'),
      functions: fnNames,
    };
  });
}

export async function fetchHouseholdsByCelebration(
  celebrationId: string
): Promise<HouseholdsResponse> {
  const res = await fetch(
    `${API_BASE}/api/celebrations/${encodeURIComponent(celebrationId)}/households`
  );
  if (!res.ok) {
    throw new Error('Failed to load households');
  }
  return res.json();
}

export async function createHouseholdRecord(
  input: CreateHouseholdInput
): Promise<HouseholdRecord> {
  const res = await fetch(`${API_BASE}/api/households`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error('Failed to save household');
  }
  return res.json();
}

export async function bulkImportHouseholds(
  celebrationId: string,
  households: CreateHouseholdInput[],
  sourceLabel = 'Recent CSV Import'
): Promise<{ imported_count: number; ids: string[] }> {
  const res = await fetch(`${API_BASE}/api/households/bulk-import`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      celebration_id: celebrationId,
      source_label: sourceLabel,
      households,
    }),
  });
  if (!res.ok) {
    throw new Error('Failed to import guest list');
  }
  return res.json();
}

export async function mergeDuplicateHouseholds(
  primaryId: string,
  duplicateId: string
): Promise<void> {
  const res = await fetch(`${API_BASE}/api/households/merge`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ primary_id: primaryId, duplicate_id: duplicateId }),
  });
  if (!res.ok) {
    throw new Error('Failed to merge duplicate households');
  }
}

export function parseHouseholdsCsv(
  csvText: string,
  celebrationId: string,
  fallbackFunctions: string[] = []
): CreateHouseholdInput[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const col = (row: string[], name: string) => {
    const idx = headers.indexOf(name);
    return idx >= 0 ? (row[idx] ?? '').trim() : '';
  };

  const rows: CreateHouseholdInput[] = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(',').map((p) => p.trim());
    const household_title = col(parts, 'household_title');
    if (!household_title) continue;

    const rawFunctions = col(parts, 'assigned_functions');
    const parsedFunctions = rawFunctions
      ? rawFunctions
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean)
      : fallbackFunctions;

    const rawVariant = col(parts, 'language_variant').toLowerCase();
    const language_variant: LanguageVariant =
      rawVariant === 'emerald' || rawVariant === 'violet' ? rawVariant : 'slate';

    rows.push({
      celebration_id: celebrationId,
      household_title,
      form_of_address: col(parts, 'form_of_address') || household_title,
      member_count: Math.max(1, Number(col(parts, 'member_count')) || 1),
      relationship: col(parts, 'relationship'),
      household_group:
        col(parts, 'household_group') || col(parts, 'relationship'),
      phone: col(parts, 'phone'),
      city: col(parts, 'city'),
      language_label: col(parts, 'language_label') || 'English',
      language_script: col(parts, 'language_script') || null,
      language_variant,
      assigned_functions: parsedFunctions,
      delivery_method: col(parts, 'delivery_method') || 'Digital Card (WhatsApp)',
      source_label: 'Recent CSV Import',
    });
  }
  return rows;
}